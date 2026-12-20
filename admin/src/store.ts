import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore'
import { auth, db } from './firebase/config'
import { canRead, keys, Data, Row, find, validate, id, specs, active } from './model'
export function subscribe(
  role: string,
  apply: (k: string, rows: Row[]) => void,
  error: (s: string) => void,
) {
  const stops = keys
    .filter((k) => canRead(k, role))
    .map((k) => {
      const c = collection(db, k)
      return onSnapshot(
        k === 'audit' ? query(c, orderBy('at', 'desc'), limit(250)) : c,
        (s) =>
          apply(
            k,
            s.docs.map((item) => ({ ...item.data(), id: item.id })),
          ),
        () => error('Cannot read ' + specs[k].name + '. Check your staff access.'),
      )
    })
  return () => stops.forEach((s) => s())
}
function changes(d: Data, k: string, r: Row, actor: string, remove: boolean) {
  const ops: { kind: string; row: Row; remove?: boolean }[] = [{ kind: k, row: r, remove }]
  if (k === 'reservations') {
    if (r.status === 'Checked out')
      ops.push({ kind: 'inventory', row: { ...find(d, 'inventory', r.unit)!, status: 'Dirty' } })
    if (r.inquiryId && find(d, 'inquiries', r.inquiryId)?.status !== 'confirmed')
      ops.push({
        kind: 'inquiries',
        row: { ...find(d, 'inquiries', r.inquiryId)!, status: 'confirmed' },
      })
    if (!d.guests.some((g) => g.mobileNumber === r.mobileNumber))
      ops.push({
        kind: 'guests',
        row: { id: id(), fullName: r.fullName, email: r.email || '', mobileNumber: r.mobileNumber },
      })
  }
  const log = {
    action: (remove ? 'Removed ' : find(d, k, r.id) ? 'Updated ' : 'Created ') + specs[k].single,
    actor,
    record: k + '/' + r.id,
    at: Date.now(),
  }
  return { ops, log }
}
export function saveDemo(d: Data, k: string, row: Row, remove = false) {
  const next = { ...d }
  const problem = validate(d, k, row, find(d, k, row.id))
  if (problem) throw Error(problem)
  const { ops, log } = changes(d, k, row, 'Demo staff', remove)
  for (const op of ops)
    next[op.kind] = [...(op.remove ? [] : [op.row]), ...d[op.kind].filter((t) => t.id !== op.row.id)]
  next.audit = [{ id: id(), ...log }, ...d.audit]
  return next
}
function space(k: string, r: Row) {
  if (k === 'reservations') return 'unit-' + r.unit
  if (k === 'inventory') return 'unit-' + r.id
  if (k === 'rates') return 'rate-' + r.category
  if (k === 'dining' || k === 'events')
    return (
      k +
      '-' +
      encodeURIComponent(
        r.venue +
          '-' +
          String(r.table || '')
            .trim()
            .toLowerCase(),
      )
    )
  return ''
}
function range(k: string, r: Row) {
  if (k === 'reservations') return active(r) ? [r.checkInDate, r.checkOutDate] : null
  if (k === 'rates') return r.status === 'Active' ? [r.from, r.until] : null
  if (['dining', 'events'].includes(k) && !['Cancelled', 'Enquiry'].includes(r.status)) {
    const start = Date.parse(r.date + 'T' + r.time + ':00+05:30')
    return [start, start + 60000 * r.duration]
  }
  return null
}
export async function saveLive(d: Data, k: string, r: Row, remove = false) {
  const actor = auth.currentUser?.uid
  if (!actor) throw Error('Please sign in again.')
  const old = find(d, k, r.id)
  const problem = validate(d, k, r, old)
  if (problem) throw Error(problem)
  const { ops, log } = changes(d, k, r, actor, remove)
  await runTransaction(db, async (tx) => {
    const pending = await Promise.all(ops.map((op) => tx.get(doc(db, op.kind, op.row.id))))
    const stale = () => {
      throw Error('This record changed. Close the form and reopen it.')
    }
    pending.forEach((snap, i) => {
      const prior = find(d, ops[i].kind, snap.id)
      if (snap.exists() !== Boolean(prior) || snap.data()?._rev !== prior?._rev) stale()
    })
    if (k === 'reservations') {
      const u = await tx.get(doc(db, 'inventory', r.unit))
      if (!u.exists() || u.data()._rev !== find(d, 'inventory', r.unit)?._rev) stale()
      if (r.inquiryId) {
        const link = doc(db, 'conversionLocks', r.inquiryId)
        const prev = await tx.get(link)
        if (prev.exists() && prev.data().booking !== r.id)
          throw Error('A reservation already exists for this enquiry.')
      }
    }
    let bill
    if (k === 'ledger' || k === 'reservations') {
      const bid = k === 'ledger' ? r.booking : r.id
      bill = await tx.get(doc(db, 'calendarLocks', 'folio-' + bid))
      if (k === 'ledger') {
        const b = await tx.get(doc(db, 'reservations', bid))
        if (!b.exists() || b.data().status === 'Checked out') stale()
      }
      const count = d.ledger.filter((t) => t.booking === bid).length
      if ((bill.data()?.count || 0) !== count) stale()
    }
    const locks = [...new Set([space(k, r), old && space(k, old)].filter(Boolean) as string[])]
    const schedules = await Promise.all(locks.map((key) => tx.get(doc(db, 'calendarLocks', key))))
    if (k === 'inventory' && old?.number !== r.number) {
      const key = (n: string) =>
        doc(db, 'roomNumbers', 'room-' + encodeURIComponent(n.trim().toLowerCase()))
      const ref = key(r.number)
      const prev = await tx.get(ref)
      if (prev.exists() && prev.data().unit !== r.id) throw Error('This room number is already in use.')
      if (old && key(old.number).id !== ref.id) tx.delete(key(old.number))
      tx.set(ref, { unit: r.id })
    }
    for (const s of schedules) {
      const entries = { ...(s.data()?.entries || {}) }
      if (k !== 'inventory') delete entries[r.id]
      const span = range(k, r)
      if (span && s.id === space(k, r)) {
        if (Object.values(entries).some((a: any) => span[0] < a[1] && a[0] < span[1]))
          throw Error('Dates were just reserved. Please choose another slot.')
        entries[r.id] = span
      }
      if (
        k === 'inventory' &&
        r.status === 'Maintenance' &&
        Object.values(entries).some(
          (a: any) =>
            a[1] > new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date()),
        )
      )
        throw Error('Move current and future reservations first.')
      if (k !== 'inventory') tx.set(s.ref, { entries })
    }
    if (k === 'ledger' && bill) tx.set(bill.ref, { count: 1 + (bill.data()?.count || 0) })
    if (k === 'reservations' && r.inquiryId)
      tx.set(doc(db, 'conversionLocks', r.inquiryId), { booking: r.id })
    for (const [i, op] of ops.entries()) {
      const ref = pending[i].ref
      if (op.remove) {
        tx.delete(ref)
        continue
      }
      const data = { ...op.row } as Record<string, any>
      delete data.id
      delete data.fcmToken
      if (!pending[i].exists()) data.createdAt = serverTimestamp()
      tx.set(ref, { ...data, updatedAt: serverTimestamp(), _rev: id() }, { merge: true })
    }
    tx.set(doc(db, 'audit', id()), { ...log, at: serverTimestamp() })
  })
}

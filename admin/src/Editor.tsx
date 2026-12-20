import { useState, FormEvent } from 'react'
import { ArrowRight, Printer, Plus, Trash2, ImagePlus, Save } from 'lucide-react'
import {
  Data,
  Field,
  Row,
  specs,
  find,
  id,
  add,
  today,
  days,
  folio,
  quote,
  money,
  fmt,
  refNo,
  active,
} from './model'
import type { Open } from './overview'
export function get(r: Row, k: string) {
  return k.split('.').reduce((obj, v) => obj?.[v], r as any)
}
function put(r: Row, k: string, value: any) {
  const [first, last] = k.split('.')
  return last ? { ...r, [first]: { ...r[first], [last]: value } } : { ...r, [first]: value }
}
export function display(d: Data, k: string, r: Row, key: string) {
  const v = get(r, key),
    t = specs[k].fields.find((f) => f[0] === key)?.[2]
  if (key === 'balance') return money(folio(r, d).balance)
  if (key === 'at')
    return new Date(v?.toMillis?.() || v || Date.now()).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    })
  if (t === 'unit') return find(d, 'inventory', v)?.number || 'Unassigned'
  if (t === 'category') return find(d, 'rooms', v)?.name || '—'
  if (t === 'booking') return find(d, 'reservations', v)?.fullName + ' · ' + refNo(v)
  if (t === 'date') return fmt(v, true)
  if ((t === 'amount' && k !== 'supplies') || t === 'positive') return money(v)
  if (Array.isArray(v)) return v.join(', ')
  if (typeof v === 'object') return '—'
  return String(v ?? '')
}
export function safeUrl(v: string) {
  return typeof v === 'string' && /^(https:\/\/|\/rooms\/|data:image\/(png|jpeg|webp);base64,)/i.test(v)
    ? v
    : ''
}
type Props = {
  d: Data
  k: string
  seed: Row
  edit: Open
  save: (k: string, r: Row, remove?: boolean) => Promise<void>
  role: string
  live: boolean
}
export function Editor({ d, k, seed, edit, save, role, live }: Props) {
  const spec = specs[k],
    old = find(d, k, seed.id)
  const [r, set] = useState<Row>(() => {
    let init: Row = { id: seed.id || id() }
    for (const [key, , type] of spec.fields) {
      let v: any =
        type === 'date'
          ? today()
          : type === 'time'
            ? '12:00'
            : type === 'amount'
              ? 0
              : type === 'count'
                ? 1
                : type?.includes('|')
                  ? type.split('|')[0]
                  : type === 'check'
                    ? false
                    : ''
      if (['checkOutDate', 'until'].includes(key)) v = add(today(), 1)
      if (key === 'duration') v = 90
      if (key === 'numberOfGuests') v = 2
      init = put(init, key, v)
    }
    if (k === 'reservations' && seed.unit) init.rate = quote(d, { ...init, ...seed })
    return { ...init, ...seed, id: init.id }
  })
  const [busy, setBusy] = useState(false),
    [err, error] = useState('')
  const lock =
    !!old &&
    (spec.fixed ||
      (k === 'reservations' && old.status === 'Checked out') ||
      (k === 'aurigaStaff' && old.role === 'Owner'))
  function update(key: string, v: any) {
    let next = put(r, key, v)
    if (
      k === 'reservations' &&
      ['unit', 'checkInDate', 'checkOutDate'].includes(key) &&
      (!old || key === 'unit')
    )
      next.rate = quote(d, next)
    error('')
    set(next)
  }
  async function commit(e: FormEvent, remove = false) {
    e.preventDefault()
    if (busy || lock) return
    if ((seed.id && !old && !['hotelInfo', 'siteImages'].includes(k)) || old?._rev !== seed._rev) {
      error('This record changed. Reopen the form to continue.')
      return
    }
    if (remove && !confirm('Remove this photograph from the gallery?')) return
    setBusy(true)
    try {
      let clean = { ...r }
      for (const [key, label, t, optional] of spec.fields) {
        let v = get(clean, key)
        if (typeof v === 'string') v = v.trim()
        if (
          t === 'tel' &&
          v &&
          (!/^[+]?[0-9 ()-]+$/.test(v) || !/^\d{7,16}$/.test(v.replace(/\D/g, '')))
        )
          throw Error('Enter a valid phone number.')
        if (!optional && t !== 'check' && (v === '' || v == null)) throw Error(label + ' is required.')
        if (t === 'list' || t === 'urls') {
          if (!Array.isArray(v))
            v = String(v || '')
              .split(t === 'urls' ? /\n/ : /,/)
              .map((s) => s.trim())
              .filter(Boolean)
          if (t === 'urls' && v.some((s: string) => !safeUrl(s)))
            throw Error('Enter one HTTPS URL per line.')
        }
        if (['amount', 'count', 'positive'].includes(t || '')) v = Number(v)
        if (t === 'image' && v && !safeUrl(v)) throw Error('Enter a valid HTTPS image URL.')
        if (t === 'check') v = Boolean(v)
        clean = put(clean, key, v ?? '')
      }
      if (k === 'aurigaStaff') {
        if (!old && find(d, k, clean.uid)) throw Error('That user already has a staff record.')
        clean.id = clean.uid
      }
      if (k === 'hotelInfo')
        clean.address.full = [
          clean.address.line1,
          clean.address.line2,
          clean.address.city,
          clean.address.state,
          clean.address.pincode,
          'India',
        ]
          .filter(Boolean)
          .join(', ')
      if (k === 'ledger' && !confirm('Post this entry? Posted entries cannot be edited.')) return
      if (
        live &&
        ['rooms', 'siteImages', 'hotelInfo', 'gallery'].includes(k) &&
        !remove &&
        !confirm(
          'Save these changes to the shared property records? This may change pages that read them.',
        )
      )
        return
      await save(k, clean, remove)
    } catch (e) {
      error(e instanceof Error ? e.message : 'Could not save changes.')
    } finally {
      setBusy(false)
    }
  }
  async function upload(key: string, f?: File) {
    if (!f) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 5 * 1024 * 1024) {
      error('Choose a JPG, PNG or WebP up to 5 MB.')
      return
    }
    if (live) return
    setBusy(true)
    const reader = new FileReader()
    reader.onload = () => update(key, reader.result)
    reader.onerror = () => error('Could not open that image.')
    reader.onloadend = () => setBusy(false)
    reader.readAsDataURL(f)
  }
  function renderField([key, title, type = 'text', optional]: Field) {
    const value = get(r, key) ?? ''
    const params = {
      name: key,
      required: !optional,
      disabled:
        lock ||
        busy ||
        (key === 'uid' && !!old) ||
        (k === 'inventory' &&
          !['Owner', 'Manager'].includes(role) &&
          ['number', 'category', 'floor'].includes(key)),
      value: Array.isArray(value) ? value.join(type === 'urls' ? '\n' : ', ') : value,
      onChange: (e: any) => update(key, e.target.value),
    }
    const choices =
      type === 'unit'
        ? d.inventory
            .filter((u) => u.status !== 'Maintenance' || u.id === value)
            .map((u) => [
              u.id,
              u.number +
                ' · ' +
                (find(d, 'rooms', u.category)?.name || 'No room type') +
                (d.reservations.some(
                  (b) =>
                    b.id !== r.id &&
                    active(b) &&
                    b.unit === u.id &&
                    b.checkInDate < r.checkOutDate &&
                    r.checkInDate < b.checkOutDate,
                )
                  ? ' · Booked'
                  : ' · ' + u.status),
            ])
        : type === 'category'
          ? d.rooms.map((c) => [c.id, c.name])
          : type === 'booking'
            ? d.reservations
                .filter((b) => b.status !== 'Checked out' || b.id === value)
                .map((b) => [b.id, b.fullName + ' · ' + refNo(b.id)])
            : type.includes('|')
              ? type.split('|').map((t) => [t, t])
              : null
    const numeric = ['count', 'amount', 'positive'].includes(type)
    return (
      <div
        key={key}
        className={
          'field ' + (['area', 'list', 'image', 'urls', 'booking'].includes(type) ? 'wide' : '')
        }
      >
        <label>
          {title}
          {choices ? (
            <select {...params}>
              <option value="">Select…</option>
              {value && !choices.some(([v]) => v === value) && <option>{value}</option>}
              {choices.map(([v, t]) => (
                <option key={v} value={v}>
                  {t}
                </option>
              ))}
            </select>
          ) : type === 'check' ? (
            <input
              type="checkbox"
              checked={!!value}
              disabled={lock}
              onChange={(e) => update(key, e.target.checked)}
            />
          ) : ['area', 'list', 'urls'].includes(type) ? (
            <textarea
              rows={3}
              {...params}
              placeholder={
                type === 'list'
                  ? 'Separate with commas'
                  : type === 'urls'
                    ? 'One HTTPS URL per line'
                    : ''
              }
            />
          ) : (
            <input
              {...params}
              type={numeric ? 'number' : type === 'image' ? 'text' : type}
              min={numeric ? (type === 'positive' ? 0.01 : type === 'count' ? 1 : 0) : undefined}
              step={numeric && type !== 'count' ? 0.01 : undefined}
              max={numeric ? 100000000 : undefined}
              maxLength={type === 'image' ? undefined : 240}
            />
          )}
        </label>
        {type === 'image' && (
          <div className="upload">
            {safeUrl(value) && <img src={safeUrl(value)} alt={title} />}
            {live ? (
              <small>Use an HTTPS image URL.</small>
            ) : (
              <label className="secondary">
                <ImagePlus size={16} /> Upload image
                <input
                  type="file"
                  hidden
                  disabled={busy}
                  accept="image/webp,image/jpeg,image/png"
                  onChange={(e) => upload(key, e.target.files?.[0])}
                />
              </label>
            )}
          </div>
        )}
      </div>
    )
  }
  const bill = k === 'reservations' && r.checkInDate && r.checkOutDate ? folio(r, d) : null
  const links = k === 'guests' ? d.reservations.filter((b) => b.mobileNumber === r.mobileNumber) : []
  return (
    <form onSubmit={commit} className="editor">
      <div className="formBody">
        {k === 'reservations' && !d.inventory.length && (
          <p>Ask a manager to add physical rooms in Room board before reserving a stay.</p>
        )}
        {k === 'aurigaStaff' && (
          <p>
            Use the UID of an existing Firebase email/password user. Reception handles stays and folios.
            Housekeeping handles rooms, tasks and supplies. Managers can also edit rates and content.
          </p>
        )}
        {k === 'ledger' && (
          <p>
            Record a payment made elsewhere. Never enter card details. Use a refund entry to return a
            payment.
          </p>
        )}
        {k === 'inquiries' && old && (
          <button
            type="button"
            className="secondary"
            onClick={() => {
              const linked = d.reservations.find((b) => b.inquiryId === r.id)
              edit(
                'reservations',
                linked || {
                  id: '',
                  fullName: r.fullName,
                  mobileNumber: r.mobileNumber,
                  email: r.email || '',
                  numberOfGuests: r.numberOfGuests,
                  checkInDate: r.checkInDate,
                  checkOutDate: r.checkOutDate,
                  inquiryId: r.id,
                  notes: r.specialRequests || '',
                },
              )
            }}
          >
            {d.reservations.some((b) => b.inquiryId === r.id)
              ? 'Open reservation'
              : 'Convert to reservation'}{' '}
            <ArrowRight size={16} />
          </button>
        )}
        {k === 'guests' && old && (
          <>
            <button
              type="button"
              className="secondary"
              onClick={() =>
                edit('reservations', {
                  id: '',
                  fullName: r.fullName,
                  mobileNumber: r.mobileNumber,
                  email: r.email,
                })
              }
            >
              <Plus size={15} /> New stay
            </button>
            {links.map((l) => (
              <button
                className="history"
                key={l.id}
                type="button"
                onClick={() => edit('reservations', l)}
              >
                {fmt(l.checkInDate, true)} · {l.status} · {refNo(l.id)}
              </button>
            ))}
          </>
        )}
        <div className="formGrid">{spec.fields.map(renderField)}</div>
        {bill && (
          <section className="summary">
            <div className="between">
              <b>Guest folio</b>
              {old && <span>{refNo(r.id)}</span>}
            </div>
            <p>
              {r.fullName} · {fmt(r.checkInDate)} – {fmt(r.checkOutDate, true)} ·{' '}
              {days(r.checkInDate, r.checkOutDate)} nights
            </p>
            <div className="between">
              <span>Room charges & extras</span>
              {money(bill.total)}
            </div>
            {bill.list.map((l) => (
              <div key={l.id} className="between">
                <small>
                  {fmt(l.date)} · {l.type} · {l.reference}
                </small>
                {money(l.amount)}
              </div>
            ))}
            <div className="between">
              <span>Payments less refunds</span>
              {money(bill.paid)}
            </div>
            <div className="between">
              <b>Balance</b>
              <b>{money(bill.balance)}</b>
            </div>
            {old && (
              <div className="row">
                {!lock && (
                  <button
                    type="button"
                    className="link"
                    onClick={() =>
                      edit('ledger', {
                        id: '',
                        booking: r.id,
                        amount: Math.max(0, folio(old, d).balance),
                      })
                    }
                  >
                    Post entry
                  </button>
                )}
                <button type="button" className="link" onClick={() => window.print()}>
                  <Printer size={16} /> Print folio
                </button>
              </div>
            )}
            {!old && r.unit && (
              <small>Suggested rate based on category and active plans. Adjust as needed.</small>
            )}
          </section>
        )}
        {k === 'events' && <p>Remaining estimate {money(r.quote - r.advance)}</p>}
        {k === 'inventory' &&
          d.reservations.some((b) => active(b) && b.unit === r.id && b.checkOutDate >= today()) && (
            <p>There are stays scheduled for this room.</p>
          )}
      </div>
      <div className="formActions">
        {err && <div role="alert">{err}</div>}
        {old && k === 'gallery' && (
          <button type="button" className="danger" onClick={(e) => commit(e, true)}>
            <Trash2 size={16} /> Remove
          </button>
        )}
        {lock ? (
          <span>Read only</span>
        ) : (
          <button disabled={busy} className="primary">
            <Save size={16} />
            {busy
              ? 'Saving…'
              : k === 'ledger'
                ? 'Post entry'
                : old
                  ? 'Save changes'
                  : 'Create ' + spec.single.toLowerCase()}
          </button>
        )}
      </div>
    </form>
  )
}

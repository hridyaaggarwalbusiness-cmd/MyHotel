import { useState } from 'react'
import { ArrowUpDown, ChevronLeft, ChevronRight, Download, Plus, Search } from 'lucide-react'
import { Data, add, find, fmt, keys, money, occupied, specs, today, refNo } from './model'
import { Avatar, Open, Pill, metrics } from './overview'
import { display, safeUrl } from './Editor'
export function download(name: string, cols: string[], rows: any[][]) {
  const raw = [cols, ...rows]
    .map((row) =>
      row
        .map((x) => {
          const v = String(x ?? '')
          return '"' + (/^[\s]*[=+@-]/.test(v) ? "'" : '') + v.replace(/"/g, '""') + '"'
        })
        .join(','),
    )
    .join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\ufeff' + raw], { type: 'text/csv;charset=utf-8;' }))
  a.download = 'Auriga-' + name + '-' + today() + '.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1500)
}
export function Records({ d, k, edit, role }: { d: Data; k: string; edit: Open; role: string }) {
  const [q, filter] = useState(''),
    [status, set] = useState(''),
    [order, sort] = useState(''),
    [index, move] = useState(0)
  const spec = specs[k],
    cols = spec.cols,
    head = (c: string) => spec.fields.find((f) => f[0] === c)?.[1] || 'Balance'
  const rows = d[k].filter(
    (r) =>
      (!status || r.status === status) &&
      [...cols.map((c) => display(d, k, r, c)), r.inquiryNumber, r.mobileNumber, r.email, refNo(r.id)]
        .join(' ')
        .toLowerCase()
        .includes(q.toLowerCase()),
  )
  const key = order.replace('-', '')
  if (order)
    rows.sort(
      (a, b) =>
        (order.startsWith('-') ? -1 : 1) *
        String(a[key] ?? display(d, k, a, key)).localeCompare(
          String(b[key] ?? display(d, k, b, key)),
          'en',
          { numeric: true },
        ),
    )
  else if (k === 'gallery') rows.sort((a, b) => a.order - b.order)
  else if (k === 'inventory') rows.sort((a, b) => a.number.localeCompare(b.number))
  else if (k === 'reservations')
    rows.sort(
      (a, b) =>
        Number(a.status === 'Checked out') - Number(b.status === 'Checked out') ||
        (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0),
    )
  else if (k !== 'audit') rows.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
  const start = Math.min(index, Math.max(0, Math.floor((rows.length - 1) / 12) * 12)),
    slice = rows.slice(start, start + 12)
  return (
    <section className="box records">
      <div className="toolbar">
        <label className="filter">
          <Search size={17} />
          <input
            aria-label="Search records"
            placeholder={'Search ' + spec.name.toLowerCase()}
            value={q}
            onChange={(e) => {
              filter(e.target.value)
              move(0)
            }}
          />
        </label>
        {spec.status && (
          <select
            aria-label="Filter status"
            value={status}
            onChange={(e) => {
              set(e.target.value)
              move(0)
            }}
          >
            <option value="">All statuses</option>
            {[...new Set(d[k].map((t) => t.status))].filter(Boolean).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        )}
        {['Owner', 'Manager'].includes(role) && (
          <button
            className="secondary"
            onClick={() =>
              download(
                k,
                cols.map(head),
                rows.map((r) => cols.map((c) => display(d, k, r, c))),
              )
            }
          >
            <Download size={16} /> Export CSV
          </button>
        )}
      </div>
      {k === 'inventory' && (
        <p className="note">
          Room types set rates and capacity. Add each physical room here to make it bookable.
        </p>
      )}
      {k === 'ledger' && (
        <p className="note">
          Manual entries only. Open a reservation to print its folio. No money is collected here.
        </p>
      )}
      {k === 'menu' && (
        <p className="note">Internal restaurant catalogue. The two public menus remain independent.</p>
      )}
      {k === 'supplies' && (
        <p className="note">
          At or below reorder point · {d.supplies.filter((r) => +r.quantity <= +r.threshold).length}{' '}
          items
        </p>
      )}
      {['gallery', 'siteImages'].includes(k) ? (
        <div className="photoGrid">
          {slice.flatMap((r) =>
            (k === 'gallery' ? ['url'] : cols.concat(['highlight1', 'highlight2'])).map((c, i) => (
              <button key={r.id + c} onClick={() => edit(k, r)}>
                <img src={safeUrl(r[c]) || undefined} alt={r.alt || 'Image slot'} />
                {r.caption || 'Highlight ' + (i + 1)} ↗
              </button>
            )),
          )}
        </div>
      ) : (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {cols.map((c) => (
                  <th key={c}>
                    <button onClick={() => sort(order === c ? '-' + c : c)}>
                      {head(c)} <ArrowUpDown size={11} />
                    </button>
                  </th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {slice.map((r) => (
                <tr key={r.id} onClick={() => k !== 'audit' && edit(k, r)}>
                  {cols.map((c, i) => {
                    const v = display(d, k, r, c)
                    return (
                      <td key={c}>
                        {!i ? (
                          <button className="recordName" disabled={k === 'audit'}>
                            {c === 'fullName' && <Avatar name={v} />}
                            {safeUrl(r.image) && <img src={r.image} alt="" />}
                            <span>
                              {v || 'Untitled'}
                              {k === 'reservations' && <small>{refNo(r.id)}</small>}
                              {k === 'supplies' && +r.quantity <= +r.threshold && <small>Reorder</small>}
                            </span>
                          </button>
                        ) : c === 'status' || c === 'priority' ? (
                          <Pill value={v || 'New'} />
                        ) : (
                          v || '—'
                        )}
                      </td>
                    )
                  })}
                  <td>{k !== 'audit' && <ChevronRight size={14} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!rows.length && (
        <p className="empty">{q || status ? 'No matches. Try another filter.' : 'No records yet.'}</p>
      )}
      <div className="pager">
        <span>
          {rows.length ? start + 1 : 0}–{start + slice.length} of {rows.length}
        </span>
        <button disabled={!start} aria-label="Previous page" onClick={() => move(start - 12)}>
          <ChevronLeft size={16} />
        </button>
        <button
          disabled={start + 12 >= rows.length}
          aria-label="Next page"
          onClick={() => move(start + 12)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  )
}
export function Calendar({
  d,
  date,
  change,
  edit,
}: {
  d: Data
  date: string
  change: (s: string) => void
  edit: Open
}) {
  const range = Array.from({ length: 7 }, (_, i) => add(date, i))
  return (
    <section className="box records">
      <div className="toolbar">
        <button className="secondary" onClick={() => change(add(date, -7))}>
          <ChevronLeft size={15} /> Week
        </button>
        <button className="secondary" onClick={() => change(today())}>
          Today
        </button>
        <button className="secondary" onClick={() => change(add(date, 7))}>
          Week <ChevronRight size={15} />
        </button>
        <small>Select a free night to reserve a room.</small>
      </div>
      <div className="scroll">
        <table className="gridTable">
          <thead>
            <tr>
              <th>Room</th>
              {range.map((day) => (
                <th key={day}>{fmt(day)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.inventory
              .slice()
              .sort((a, b) => a.number.localeCompare(b.number))
              .map((u) => (
                <tr key={u.id}>
                  <td>
                    <b>{u.number}</b>
                    <small>{find(d, 'rooms', u.category)?.shortName}</small>
                  </td>
                  {range.map((day) => {
                    const b = d.reservations.find((r) => r.unit === u.id && occupied(r, day))
                    return (
                      <td key={day}>
                        <button
                          disabled={!b && u.status === 'Maintenance'}
                          className={b ? 'booked' : ''}
                          onClick={() =>
                            edit(
                              'reservations',
                              b || { id: '', checkInDate: day, checkOutDate: add(day, 1), unit: u.id },
                            )
                          }
                        >
                          {b ? b.fullName : u.status === 'Maintenance' ? 'Closed' : <Plus size={14} />}
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {!d.inventory.length && <p className="empty">Add rooms in Room board to start the calendar.</p>}
    </section>
  )
}
export function Reports({ d, date }: { d: Data; date: string }) {
  const [range, set] = useState(30)
  const rows = Array.from({ length: range }, (_, i) => {
    const s = add(date, -i),
      m = metrics(d, s)
    return [
      s,
      m.available,
      m.stays.length,
      m.occ + '%',
      m.revenue,
      Math.round(m.revenue / (m.stays.length || 1)),
      Math.round(m.revenue / (m.available || 1)),
      d.ledger
        .filter((t) => t.date === s)
        .reduce(
          (a, t) => a + (t.type === 'Charge' ? 0 : t.type === 'Payment' ? +t.amount : -t.amount),
          0,
        ),
    ]
  })
  const headers = [
    'Date',
    'Sellable',
    'Sold',
    'Occupancy',
    'Room revenue',
    'ADR',
    'RevPAR',
    'Net receipts',
  ]
  return (
    <section className="box records">
      <div className="toolbar">
        <select value={range} onChange={(e) => set(+e.target.value)}>
          {[7, 30, 90].map((v) => (
            <option key={v} value={v}>
              {v} days
            </option>
          ))}
        </select>
        <button className="secondary" onClick={() => download('reports', headers, rows)}>
          <Download size={15} /> Export CSV
        </button>
      </div>
      <p className="note">
        Booked nights at agreed rates, before taxes. Historical occupancy uses current sellable
        inventory. ADR is revenue per sold room. RevPAR is revenue per sellable room.
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {headers.map((v) => (
                <th key={v}>{v}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((v, j) => (
                  <td key={j}>{j > 3 ? money(+v) : v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
export function search(d: Data, q: string) {
  return keys
    .flatMap((k) =>
      d[k]
        .filter((r) =>
          specs[k].cols
            .map((c) => display(d, k, r, c))
            .join(' ')
            .concat(' ', r.mobileNumber || '', ' ', refNo(r.id))
            .toLowerCase()
            .includes(q.toLowerCase()),
        )
        .slice(0, 4)
        .map((r) => ({ k, r })),
    )
    .slice(0, 25)
}

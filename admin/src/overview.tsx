import { useState } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  ChevronRight,
  ArrowRight,
  BedDouble,
  IndianRupee,
  CalendarCheck2,
  LogIn,
  LogOut,
  ChevronDown,
  Users,
} from 'lucide-react'
import { Data, Row, add, today, occupied, active, money, fmt, find, refNo, days } from './model'
export type Open = (kind: string, r?: Row) => void
export const initials = (s: string) =>
  s
    ?.trim()
    ?.split(/\s+/)
    .slice(0, 2)
    .map((t) => t[0])
    .join('')
    .toUpperCase()
export function Avatar({ name }: { name: string }) {
  return <span className={'avatar a' + ((name?.charCodeAt(0) || 0) % 5)}>{initials(name)}</span>
}
export function Pill({ value }: { value: string }) {
  const c = /cancel|reject|urgent|dirty|out|suspend|maintenance/i.test(value)
    ? 'red'
    : /pending|following|high|tentative|inspection|unread|new|open|booked/i.test(value)
      ? 'gold'
      : /confirmed|cleaning|progress|direct|seated/i.test(value)
        ? 'blue'
        : 'green'
  return <span className={'pill ' + c}>{value}</span>
}
const sum = (rs: Row[], field: string) => rs.reduce((n, r) => n + Number(r[field] || 0), 0)
const compact = (n: number) =>
  n >= 100000
    ? (n / 1e5).toFixed(1) + 'L'
    : n >= 1000
      ? (n / 1e3).toFixed(1) + 'k'
      : String(Math.round(n))
export function metrics(d: Data, s: string) {
  const stays = d.reservations.filter((r) => occupied(r, s)),
    available = d.inventory.filter((r) => r.status !== 'Maintenance').length
  const revenue = sum(stays, 'rate')
  return {
    stays,
    available,
    revenue,
    occ: available ? Math.round((stays.length * 100) / available) : 0,
    arrivals: d.reservations.filter((r) => active(r) && r.checkInDate === s),
    departures: d.reservations.filter((r) => active(r) && r.checkOutDate === s),
  }
}
function path(points: number[], w: number, h: number, top: number) {
  const step = w / Math.max(points.length - 1, 1)
  return points
    .map((v, i) => {
      const y = h * (1 - v / top),
        x = step * i,
        half = x - step / 2
      return i
        ? 'C' + half + ',' + h * (1 - points[i - 1] / top) + ' ' + half + ',' + y + ' ' + x + ',' + y
        : 'M0,' + y
    })
    .join(' ')
}
function Revenue({ d, date }: { d: Data; date: string }) {
  const [range, set] = useState(7),
    [hover, select] = useState<number | null>(null)
  const rows = Array.from({ length: range }, (_, i) => {
    const s = add(date, i + 1 - range)
    return { s, value: metrics(d, s).revenue, previous: metrics(d, add(s, -range)).revenue }
  })
  const peak = Math.max(1, ...rows.map((r) => Math.max(r.previous, r.value)))
  const interval = 10 ** Math.max(0, Math.floor(Math.log10(peak / 4)))
  const max = Math.ceil(peak / interval / 4) * interval * 4
  const width = 640,
    height = 164,
    curve = path(
      rows.map((r) => r.value),
      width,
      height,
      max,
    )
  return (
    <section className="box revenue">
      <div className="between">
        <h3>Room revenue</h3>
        <label className="period">
          Last {range} days <ChevronDown size={14} />
          <select
            aria-label="Revenue period"
            value={range}
            onChange={(e) => {
              set(+e.target.value)
              select(null)
            }}
          >
            {[7, 14, 30].map((n) => (
              <option key={n} value={n}>
                Last {n} days
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="between total">
        <strong>{money(rows.reduce((s, r) => s + r.value, 0))}</strong>
        <div className="legend">
          <span>This period</span>
          <span>Previous</span>
        </div>
      </div>
      <div className="chart">
        <div className="ticks">
          {[4, 3, 2, 1, 0].map((n) => (
            <small key={n}>₹{compact((max * n) / 4)}</small>
          ))}
        </div>
        <svg viewBox="0 0 640 164" preserveAspectRatio="none" aria-label="Daily booked room revenue">
          <defs>
            <linearGradient id="revenueFill" x2="0" y2="1">
              <stop stopColor="#21836c" stopOpacity=".26" />
              <stop offset="100%" stopColor="#21836c" stopOpacity=".01" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={'M0 ' + 41 * i + 'H640'} stroke="#e6eae6" strokeDasharray="4 4" />
          ))}
          <path d={curve + ' L640,164 L0,164Z'} fill="url(#revenueFill)" />
          <path
            d={path(
              rows.map((r) => r.previous),
              width,
              height,
              max,
            )}
            fill="none"
            stroke="#cba365"
            strokeDasharray="6 6"
            strokeWidth="2"
          />
          <path
            d={curve}
            fill="none"
            stroke="#126754"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {rows.map((r, i) => (
          <button
            className="point"
            key={r.s}
            aria-label={fmt(r.s) + ' ' + money(r.value)}
            style={{ left: (i / (range - 1)) * 100 + '%', width: 96 / range + '%' }}
            onMouseEnter={() => select(i)}
            onMouseLeave={() => select(null)}
            onFocus={() => select(i)}
            onBlur={() => select(null)}
            onClick={() => select(i)}
          >
            <i
              style={{ top: (1 - r.value / max) * 100 + '%', opacity: range > 7 && hover !== i ? 0 : 1 }}
            />
          </button>
        ))}
        {hover !== null && (
          <div
            className="tip"
            style={{ left: Math.max(22, Math.min(78, (hover / (range - 1)) * 100)) + '%' }}
          >
            {fmt(rows[hover].s)} · {money(rows[hover].value)}
            <br />
            Previous {money(rows[hover].previous)}
          </div>
        )}
        <div className="axis">
          {Array.from({ length: 7 }, (_, i) => (
            <small key={i}>{fmt(rows[Math.round((i * (range - 1)) / 6)].s)}</small>
          ))}
        </div>
      </div>
    </section>
  )
}
function Breakdown({ d, date, go }: { d: Data; date: string; go: (s: string) => void }) {
  const m = metrics(d, date),
    parts = [
      { key: 'Booked', count: m.stays.length, color: '#126052' },
      { key: 'Available', count: Math.max(0, m.available - m.stays.length), color: '#cfac72' },
      { key: 'Maintenance', count: d.inventory.length - m.available, color: '#e6e6de' },
    ]
  let n = 0
  const bg = parts
    .map(
      (p) => p.color + ' ' + n + '% ' + (n += (p.count * 100) / Math.max(1, d.inventory.length)) + '%',
    )
    .join(',')
  return (
    <section className="box breakdown">
      <div className="between">
        <h3>Room status</h3>
        <button className="arrow" aria-label="View rooms" onClick={() => go('inventory')}>
          <ArrowUpRight size={19} />
        </button>
      </div>
      <div className="ringWrap">
        <div
          className="ring"
          style={{ background: d.inventory.length ? 'conic-gradient(' + bg + ')' : '#eee' }}
        >
          <div>
            <strong>{d.inventory.length}</strong>
            <small>Total rooms</small>
          </div>
        </div>
        <div className="parts">
          {parts.map((p) => (
            <div key={p.key}>
              <i style={{ background: p.color }} />
              {p.key}
              <b>{p.count}</b>
            </div>
          ))}
        </div>
      </div>
      <button className="footLink" onClick={() => go('calendar')}>
        View availability <ArrowRight size={15} />
      </button>
    </section>
  )
}
export function Overview({
  d,
  go,
  edit,
  date,
}: {
  d: Data
  go: (k: string) => void
  edit: Open
  date: string
}) {
  const m = metrics(d, date),
    [tab, set] = useState('Arrivals')
  const list =
    tab === 'Arrivals'
      ? m.arrivals
      : tab === 'Departures'
        ? m.departures
        : m.stays.filter((r) => r.status === 'Checked in')
  const stats = [
    {
      name: 'Occupancy',
      icon: BedDouble,
      get: (a: typeof m) => a.occ,
      display: m.occ + '%',
      hint: m.stays.length + ' of ' + m.available + ' rooms',
      color: '#186555',
    },
    {
      name: 'Room revenue',
      icon: IndianRupee,
      get: (a: typeof m) => a.revenue,
      display: money(m.revenue),
      hint: 'Booked nights',
      color: '#b88740',
    },
    {
      name: 'Arrivals',
      icon: LogIn,
      get: (a: typeof m) => a.arrivals.length,
      display: m.arrivals.length,
      hint: m.arrivals.filter((r) => r.status === 'Confirmed').length + ' pending',
      color: '#527899',
    },
    {
      name: 'Departures',
      icon: LogOut,
      get: (a: typeof m) => a.departures.length,
      display: m.departures.length,
      hint: m.departures.filter((r) => r.status === 'Checked in').length + ' pending',
      color: '#a16658',
    },
  ]
  return (
    <>
      <div className="stats">
        {stats.map((s, i) => {
          const numbers = Array.from({ length: 8 }, (_, j) => s.get(metrics(d, add(date, j - 7))))
          const delta = numbers[7] - numbers[6],
            Trend = delta < 0 ? ArrowDownLeft : ArrowUpRight
          return (
            <button
              className="box stat"
              key={i}
              onClick={() => {
                if (i === 0) go('calendar')
                else if (i === 1) go('reservations')
                else {
                  set(s.name)
                  document.querySelector('.movement')?.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              <span>
                <span className="statIcon" style={{ color: s.color, background: s.color + '14' }}>
                  <s.icon size={18} />
                </span>
                {s.name}
              </span>
              <strong>{s.display}</strong>
              <div className="misc">
                <small>{s.hint}</small>
                {delta !== 0 && (
                  <em title="Change since yesterday" style={{ color: s.color }}>
                    <Trend size={13} />
                    {compact(Math.abs(delta))}
                    {!i ? ' pp' : ''}
                  </em>
                )}
              </div>
              <svg
                className={'spark ' + (String(s.display).length > 6 ? 'narrow' : '')}
                viewBox="0 0 94 37"
                preserveAspectRatio="none"
              >
                <path
                  d={path(numbers, 94, 35, Math.max(...numbers, 1))}
                  stroke={s.color}
                  strokeWidth={2}
                  fill="none"
                />
              </svg>
            </button>
          )
        })}
      </div>
      <div className="charts">
        <Revenue d={d} date={date} />
        <Breakdown d={d} date={date} go={go} />
      </div>
      <div className="charts lower">
        <section className="box movement">
          <div className="between">
            <h3>{date === today() ? 'Today’s movements' : 'Guest movements'}</h3>
            <button className="link" onClick={() => go('reservations')}>
              View all <ChevronRight size={15} />
            </button>
          </div>
          <div className="tabs">
            {['Arrivals', 'Departures', 'In house'].map((t) => (
              <button className={tab === t ? 'active' : ''} onClick={() => set(t)} key={t}>
                {t}{' '}
                <small>
                  {t === 'Arrivals'
                    ? m.arrivals.length
                    : t === 'Departures'
                      ? m.departures.length
                      : m.stays.filter((r) => r.status === 'Checked in').length}
                </small>
              </button>
            ))}
          </div>
          {list.slice(0, 6).map((r) => (
            <button className="movementRow" key={r.id} onClick={() => edit('reservations', r)}>
              <Avatar name={r.fullName} />
              <div>
                <b>{r.fullName}</b>
                <small>{refNo(r.id)}</small>
              </div>
              <span>Room {find(d, 'inventory', r.unit)?.number}</span>
              <span>{days(r.checkInDate, r.checkOutDate)} nights</span>
              <Pill value={r.status} />
              <ChevronRight size={15} />
            </button>
          ))}
          {!list.length && <p className="empty">No stays in this view.</p>}
        </section>
        <section className="box inbox">
          <h3>Needs attention</h3>
          {[
            [
              'inquiries',
              'Pending enquiries',
              d.inquiries.filter((r) => r.status === 'pending').length,
              MessagesIcon,
            ],
            [
              'inventory',
              'Rooms to clean',
              d.inventory.filter((r) => r.status === 'Dirty').length,
              BedDouble,
            ],
            [
              'tasks',
              'Open requests',
              d.tasks.filter((r) => r.status !== 'Done').length,
              CalendarCheck2,
            ],
            [
              'contact_messages',
              'New messages',
              d.contact_messages.filter((r) => !['Resolved', 'read'].includes(r.status)).length,
              Users,
            ],
          ].map(([k, label, num, I]) => {
            const Icon = I as typeof Users
            return (
              <button key={String(k)} className="attention" onClick={() => go(String(k))}>
                <Icon size={18} />
                <span>{String(label)}</span>
                <b>{Number(num)}</b>
                <ChevronRight size={15} />
              </button>
            )
          })}
        </section>
      </div>
    </>
  )
}
import { MessagesSquare as MessagesIcon } from 'lucide-react'

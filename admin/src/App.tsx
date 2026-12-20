import { useEffect, useState, useRef, ReactNode, FormEvent } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, onSnapshot } from 'firebase/firestore'
import {
  Bell,
  Menu,
  Search,
  X,
  LogIn,
  LogOut,
  ChevronRight,
  ChevronDown,
  Plus,
  CalendarDays,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  DoorOpen,
  Pencil,
} from 'lucide-react'
import { auth, db } from './firebase/config'
import { keys, Row, specs, find, today, add, allowed, fmt, empty, canRead } from './model'
import { demo } from './demo'
import { subscribe, saveDemo, saveLive } from './store'
import { Overview, Avatar, Open, Pill } from './overview'
import { Calendar, Records, Reports, search } from './Records'
import { Editor, display } from './Editor'
type Staff = { uid: string; role: string; name: string }
function Dialog({
  children,
  title,
  close,
  drawer = false,
}: {
  children: ReactNode
  title: string
  close: () => void
  drawer?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={drawer ? 'drawer' : 'modal'}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="panel">
        <div className="panelTitle between">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
function Login() {
  const [busy, set] = useState(false),
    [error, warn] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    set(true)
    warn('')
    try {
      await signInWithEmailAndPassword(auth, String(f.get('email')).trim(), String(f.get('password')))
    } catch {
      warn('Unable to sign in. Check your email, password and connection.')
    } finally {
      set(false)
    }
  }
  return (
    <form className="login" onSubmit={submit}>
      <img src="/rooms/room-executive.jpg" alt="" />
      <p>Use your approved staff account to access live property records. Demo changes stay separate.</p>
      <label>
        Email address
        <input type="email" name="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input type="password" name="password" autoComplete="current-password" required />
      </label>
      {error && <div role="alert">{error}</div>}
      <button className="primary" disabled={busy}>
        <ShieldCheck size={17} />
        {busy ? 'Checking access…' : 'Sign in to live records'}
      </button>
    </form>
  )
}
const aliases: Record<string, string> = {
  'hotel-info': 'hotelInfo',
  'contact-messages': 'contact_messages',
  'visual-editor': 'siteImages',
}
function Workspace({ staff, leave }: { staff?: Staff; leave: () => void }) {
  const role = staff?.role || 'Owner',
    home = role === 'Housekeeping' ? 'housekeeping' : 'overview'
  const nav = Object.keys(specs).filter((k) => allowed(k, role))
  function route() {
    const path = location.hash.slice(1) || location.pathname.slice(1)
    return nav.includes(aliases[path] || path) ? aliases[path] || path : home
  }
  const [page, setPage] = useState(route),
    [mobile, menu] = useState(false),
    [date, change] = useState(today)
  const [d, setData] = useState(() => (staff ? empty() : demo())),
    [ready, loaded] = useState(!staff),
    [problem, fail] = useState('')
  const [dialog, open] = useState(!staff && location.pathname === '/login' ? 'login' : ''),
    [seed, pick] = useState<Row>({ id: '' }),
    [term, filter] = useState('')
  const [notice, say] = useState('')
  const spec = specs[page],
    live = !!staff
  const close = () => open('')
  const edit: Open = (k, row = { id: '' }) => {
    if (!nav.includes(k) || k === 'audit') return
    pick(['siteImages', 'hotelInfo'].includes(k) ? find(d, k, 'main') || { id: 'main' } : row)
    open(k)
  }
  const go = (k: string) => {
    location.hash = k
    setPage(k)
    menu(false)
    close()
    window.scrollTo(0, 0)
  }
  useEffect(() => {
    if (!live) return
    const remaining = new Set(keys.filter((k) => canRead(k, role)))
    const counts: Record<string, number> = {}
    return subscribe(
      role,
      (k, rows) => {
        if (['inquiries', 'contact_messages'].includes(k) && rows.length > counts[k])
          say('New ' + specs[k].single.toLowerCase() + ' received')
        counts[k] = rows.length
        setData((current) => ({ ...current, [k]: rows }))
        remaining.delete(k)
        if (!remaining.size) loaded(true)
      },
      fail,
    )
  }, [live, role])
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => say(''), 3300)
      return () => clearTimeout(t)
    }
  }, [notice])
  useEffect(() => {
    const hash = () => {
      setPage(route())
      menu(false)
      close()
      window.scrollTo(0, 0)
    }
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        if (!dialog && ready) {
          filter('')
          open('search')
        }
      }
      if (e.key === 'Escape') menu(false)
    }
    addEventListener('hashchange', hash)
    addEventListener('keydown', key)
    return () => {
      removeEventListener('hashchange', hash)
      removeEventListener('keydown', key)
    }
  })
  async function save(k: string, r: Row, remove = false) {
    if (live) await saveLive(d, k, r, remove)
    else setData(saveDemo(d, k, r, remove))
    close()
    say(specs[k].single + (remove ? ' removed' : ' saved') + (live ? '' : ' in demo'))
  }
  const alerts = [
    ...d.inquiries
      .filter((r) => !r.status || r.status === 'pending')
      .map((r) => ({ k: 'inquiries', r })),
    ...d.contact_messages
      .filter((r) => !['Resolved', 'read'].includes(r.status))
      .map((r) => ({ k: 'contact_messages', r })),
    ...d.tasks.filter((r) => r.status !== 'Done').map((r) => ({ k: 'tasks', r })),
  ]
  const datePage = ['overview', 'calendar', 'reports'].includes(page)
  const singleton = ['hotelInfo', 'siteImages'].includes(page)
  const create =
    page === 'reports' ||
    page === 'audit' ||
    (page === 'inventory' && !['Owner', 'Manager'].includes(role))
      ? ''
      : datePage
        ? 'reservations'
        : page === 'housekeeping'
          ? 'tasks'
          : page
  const results =
    dialog === 'search' && term.trim()
      ? search(d, term.trim()).filter((x) => x.k !== 'audit' && nav.includes(x.k))
      : alerts
  return (
    <>
      {mobile && <button aria-label="Close navigation" className="shade" onClick={() => menu(false)} />}
      <aside className={mobile ? 'visible' : ''}>
        <button className="brand" onClick={() => go(home)}>
          <img src="/favicon.svg" alt="" />
          <span>
            Auriga<small>RESORTS</small>
          </span>
        </button>
        <nav>
          {[...new Set(nav.map((k) => specs[k].group))].map((g) => (
            <div key={g}>
              <h4>{g}</h4>
              {nav
                .filter((k) => specs[k].group === g)
                .map((k) => {
                  const Icon = specs[k].icon,
                    count = ['inquiries', 'contact_messages'].includes(k)
                      ? alerts.filter((a) => a.k === k).length
                      : 0
                  return (
                    <a
                      key={k}
                      className={k === page ? 'chosen' : ''}
                      href={'#' + k}
                      aria-current={page === k ? 'page' : undefined}
                      onClick={() => menu(false)}
                    >
                      <Icon size={17} />
                      {specs[k].name}
                      {count > 0 && <em>{count}</em>}
                    </a>
                  )
                })}
            </div>
          ))}
        </nav>
        <div className="profile">
          <Avatar name={staff?.name || 'Aarav Singh'} />
          <div>
            <b>{staff?.name || 'Aarav Singh'}</b>
            <small>{live ? role : 'Demo owner'}</small>
          </div>
          <button
            className="icon"
            aria-label={live ? 'Sign out' : 'Reset demo'}
            title={live ? 'Sign out' : 'Reset demo'}
            onClick={() => {
              if (live) leave()
              else if (confirm('Reset all demo changes?')) {
                setData(demo())
                change(today())
                go(home)
                say('Demo reset')
              }
            }}
          >
            {live ? <LogOut size={18} /> : <RotateCcw size={16} />}
          </button>
        </div>
      </aside>
      <main>
        <header>
          <button aria-label="Navigation" className="mobile icon" onClick={() => menu(true)}>
            <Menu size={22} />
          </button>
          <button
            className="global"
            aria-label="Global search"
            onClick={() => {
              filter('')
              open('search')
            }}
          >
            <Search size={18} />
            <span>Search guests, rooms, bookings…</span>
            <kbd>Ctrl K</kbd>
          </button>
          <div
            className={'mode ' + (live ? 'live' : '')}
            title={live ? 'Signed in to live records' : 'Sample data resets on refresh'}
          >
            {live ? 'Live records' : 'Demo mode'}
          </div>
          <button className="icon bell" aria-label="Notifications" onClick={() => open('alerts')}>
            <Bell size={20} />
            {!!alerts.length && <i />}
          </button>
          <button className="signin" onClick={() => (live ? leave() : open('login'))}>
            {live ? <LogOut size={17} /> : <LogIn size={17} />}
            {live ? 'Sign out' : 'Staff sign in'}
          </button>
        </header>
        <div className="content">
          <div className="heading between">
            <h1>{page === 'overview' ? 'Property overview' : spec.name}</h1>
            <div className="row">
              {datePage && (
                <label className="date">
                  <CalendarDays size={16} />
                  {fmt(date, true)}
                  <ChevronDown size={14} />
                  <input
                    aria-label="Business date"
                    type="date"
                    value={date}
                    min="2000-01-01"
                    max="2100-12-31"
                    onChange={(e) => {
                      if (e.target.value && e.target.validity.valid) change(e.target.value)
                    }}
                    onClick={(e) => e.currentTarget.showPicker?.()}
                  />
                </label>
              )}
              {create && (
                <button
                  className="primary"
                  disabled={!ready || !!problem}
                  onClick={() =>
                    edit(
                      create,
                      create === 'reservations' && datePage
                        ? { id: '', checkInDate: date, checkOutDate: add(date, 1) }
                        : undefined,
                    )
                  }
                >
                  {singleton ? <Pencil size={15} /> : <Plus size={17} />}
                  {singleton ? 'Edit details' : 'New ' + specs[create].single.toLowerCase()}
                </button>
              )}
            </div>
          </div>
          {problem ? (
            <p role="alert">{problem}</p>
          ) : !ready ? (
            <p className="empty">Loading property records…</p>
          ) : page === 'overview' ? (
            <>
              {live && !d.inventory.length && (
                <button className="setup" onClick={() => go('inventory')}>
                  Set up physical rooms to begin taking reservations <ArrowRight size={16} />
                </button>
              )}
              <Overview {...{ d, go, edit, date }} />
            </>
          ) : page === 'reports' ? (
            <Reports {...{ d, date }} />
          ) : page === 'calendar' ? (
            <Calendar {...{ d, date, change, edit }} />
          ) : page === 'housekeeping' ? (
            <div className="rooms">
              {d.inventory
                .slice()
                .sort((a, b) => a.number.localeCompare(b.number))
                .map((r) => (
                  <button className="box room" key={r.id} onClick={() => edit('inventory', r)}>
                    <div className="between">
                      <DoorOpen size={22} />
                      <Pill value={r.status} />
                    </div>
                    <strong>Room {r.number}</strong>
                    <small>
                      {r.floor} · {r.assigned || 'Unassigned'}
                    </small>
                  </button>
                ))}
              {!d.inventory.length && <p>No rooms configured yet.</p>}
            </div>
          ) : (
            <Records {...{ d, role, edit }} k={page} key={page} />
          )}
        </div>
      </main>
      {dialog === 'login' ? (
        <Dialog title="Staff sign in" close={close}>
          <Login />
        </Dialog>
      ) : dialog === 'search' || dialog === 'alerts' ? (
        <Dialog title={dialog === 'search' ? 'Search property' : 'Notifications'} close={close}>
          <div className="results">
            {dialog === 'search' && (
              <input
                autoFocus
                placeholder="Search by name, room, phone or reference"
                value={term}
                onChange={(e) => filter(e.target.value)}
              />
            )}
            {dialog === 'search' && !term && <h4>Needs attention</h4>}
            {results.map(({ k, r }) => (
              <button key={k + r.id} onClick={() => edit(k, r)}>
                <span>
                  {display(d, k, r, specs[k].cols[0]) || specs[k].single}
                  <small>
                    {specs[k].name} · {display(d, k, r, specs[k].cols[1] || 'status').slice(0, 42)}
                  </small>
                </span>
                <ChevronRight size={16} />
              </button>
            ))}
            {!results.length && <p className="empty">{term ? 'No matches' : 'All caught up'}</p>}
          </div>
        </Dialog>
      ) : (
        dialog && (
          <Dialog title={(seed.id ? '' : 'New ') + specs[dialog].single} close={close} drawer>
            <Editor key={dialog + seed.id} {...{ seed, edit, d, save, role, live }} k={dialog} />
          </Dialog>
        )
      )}
      {notice && (
        <div role="status" className="toast">
          {notice}
        </div>
      )}
    </>
  )
}
export default function App() {
  const [staff, set] = useState<Staff>(),
    [error, warn] = useState('')
  const leave = () => {
    set(undefined)
    void signOut(auth)
  }
  useEffect(() => {
    let stop = () => {}
    const unsub = onAuthStateChanged(auth, (user) => {
      stop()
      set(undefined)
      if (!user) return
      const reject = () => {
        leave()
        warn('Live access requires an active staff account and a working connection.')
      }
      stop = onSnapshot(
        doc(db, 'aurigaStaff', user.uid),
        { includeMetadataChanges: true },
        (s) => {
          if (s.metadata.fromCache) return
          const data = s.data()
          if (auth.currentUser?.uid !== user.uid) return
          if (
            data?.status !== 'Active' ||
            !['Owner', 'Manager', 'Reception', 'Housekeeping'].includes(data.role)
          ) {
            reject()
            return
          }
          warn('')
          set({ uid: user.uid, name: data.name, role: data.role })
        },
        reject,
      )
    })
    return () => {
      unsub()
      stop()
    }
  }, [])
  useEffect(() => {
    if (!staff) return
    let t: number
    const reset = () => {
      clearTimeout(t)
      t = window.setTimeout(leave, 30 * 60 * 1000)
    }
    reset()
    const events = ['keydown', 'pointerdown', 'scroll']
    events.forEach((evt) => window.addEventListener(evt, reset))
    return () => {
      clearTimeout(t)
      events.forEach((evt) => window.removeEventListener(evt, reset))
    }
  }, [staff])
  return (
    <>
      <Workspace key={staff ? staff.uid + staff.role : 'demo'} staff={staff} leave={leave} />
      {error && (
        <Dialog title="Staff access" close={() => warn('')}>
          <p className="empty">{error}</p>
        </Dialog>
      )}
    </>
  )
}

import {
  LayoutDashboard,
  CalendarDays,
  CalendarClock,
  DoorOpen,
  Users,
  Brush,
  Utensils,
  Flower2,
  ClipboardList,
  Mail,
  MessagesSquare,
  House,
  Receipt,
  ChartNoAxesCombined,
  Images,
  Tags,
  ShieldCheck,
  History,
  Settings,
  Package,
  Building2,
  PanelsTopLeft,
  ShoppingBag,
} from 'lucide-react'
export type Row = { id: string; [field: string]: any }
export type Data = Record<string, Row[]>
export type Field = [string, string, string?, string?]
type Spec = {
  name: string
  single: string
  icon: typeof House
  fields: Field[]
  cols: string[]
  group: string
  roles: string
  status?: string
  fixed?: boolean
}
export const specs: Record<string, Spec> = {}
let group = 'Front office'
function define(
  k: string,
  name: string,
  single: string,
  icon: typeof House,
  roles: string,
  fields: Field[] = [],
  cols: string[] = [],
  status?: string,
  fixed = false,
) {
  specs[k] = { name, single, icon, roles, fields, cols, status, fixed, group }
}
export const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
export const add = (s: string, n: number) =>
  new Date(Date.parse(s) + 86400000 * n).toISOString().slice(0, 10)
export const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000)
export const fmt = (s: string, year = false) =>
  s && isFinite(Date.parse(s))
    ? new Date(s).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: year ? 'numeric' : undefined,
        timeZone: 'UTC',
      })
    : '—'
export const money = (v: number) =>
  '₹' + Number(v || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })
export const id = () => crypto.randomUUID()
const guest: Field = ['fullName', 'Guest name', 'text'],
  phone: Field = ['mobileNumber', 'Phone', 'tel'],
  email: Field = ['email', 'Email', 'email', 'optional'],
  notes: Field = ['notes', 'Notes', 'area', 'optional'],
  unit: Field = ['unit', 'Room', 'unit'],
  start: Field = ['checkInDate', 'Check-in', 'date'],
  end: Field = ['checkOutDate', 'Check-out', 'date'],
  pax: Field = ['numberOfGuests', 'Guests', 'count'],
  source: Field = ['source', 'Source', 'Direct|Walk-in|Phone|Agent|OTA'],
  date: Field = ['date', 'Date', 'date'],
  time: Field = ['time', 'Time', 'time'],
  assigned: Field = ['assigned', 'Assigned to', 'text', 'optional'],
  category: Field = ['category', 'Category', 'category'],
  img: Field = ['image', 'Cover photo', 'image', 'optional']
const front = 'Manager Reception',
  all = 'Manager Reception Housekeeping',
  roomStates = 'Ready|Dirty|Cleaning|Inspection|Maintenance'
define('overview', 'Overview', 'Overview', LayoutDashboard, front)
define('calendar', 'Calendar', 'Calendar', CalendarDays, front)
define(
  'reservations',
  'Reservations',
  'Reservation',
  CalendarClock,
  front,
  [
    guest,
    phone,
    email,
    start,
    end,
    unit,
    pax,
    ['rate', 'Nightly rate (₹)', 'amount'],
    source,
    ['status', 'Status', 'Confirmed|Checked in|Checked out|Cancelled|No show'],
    notes,
  ],
  ['fullName', 'unit', 'checkInDate', 'checkOutDate', 'balance', 'status'],
  'status',
)
define(
  'guests',
  'Guests',
  'Guest',
  Users,
  front,
  [
    guest,
    phone,
    email,
    ['city', 'Home city', 'text', 'optional'],
    ['preferences', 'Stay preferences', 'area', 'optional'],
    notes,
  ],
  ['fullName', 'mobileNumber', 'email', 'city'],
)
define(
  'inquiries',
  'Enquiries',
  'Enquiry',
  MessagesSquare,
  front,
  [
    guest,
    phone,
    email,
    start,
    end,
    pax,
    ['roomCategory', 'Room category'],
    ['specialRequests', 'Requests', 'area', 'optional'],
    ['status', 'Status', 'pending|confirmed|rejected'],
    ['adminNotes', 'Staff notes', 'area', 'optional'],
  ],
  ['fullName', 'mobileNumber', 'roomCategory', 'checkInDate', 'status'],
  'status',
)
define(
  'contact_messages',
  'Messages',
  'Message',
  Mail,
  front,
  [
    ['name', 'Sender'],
    ['phone', 'Phone', 'tel', 'optional'],
    email,
    ['subject', 'Subject'],
    ['message', 'Message', 'area'],
    ['status', 'Status', 'New|Following up|Resolved'],
    notes,
  ],
  ['name', 'subject', 'email', 'status'],
  'status',
)
group = 'Operations'
define(
  'inventory',
  'Room board',
  'Room',
  DoorOpen,
  all,
  [
    ['number', 'Room number'],
    category,
    ['floor', 'Floor or wing'],
    ['status', 'Housekeeping', roomStates],
    assigned,
    notes,
  ],
  ['number', 'category', 'floor', 'assigned', 'status'],
  'status',
)
define('housekeeping', 'Housekeeping', 'Housekeeping', Brush, all)
define(
  'tasks',
  'Service desk',
  'Task',
  ClipboardList,
  all,
  [
    ['name', 'Request'],
    ['type', 'Department', 'Maintenance|Housekeeping|Concierge|Transport|Spa|Other'],
    ['location', 'Location'],
    ['priority', 'Priority', 'Normal|High|Urgent'],
    date,
    assigned,
    ['status', 'Status', 'Open|In progress|Done'],
    notes,
  ],
  ['name', 'location', 'priority', 'date', 'assigned', 'status'],
  'status',
)
define(
  'dining',
  'Dining',
  'Table reservation',
  Utensils,
  front,
  [
    guest,
    phone,
    ['venue', 'Venue', 'The Pavilion|Poolside Grill|In-room dining'],
    ['table', 'Table or suite'],
    date,
    time,
    ['duration', 'Minutes', 'count'],
    pax,
    ['status', 'Status', 'Booked|Seated|Completed|Cancelled'],
    notes,
  ],
  ['fullName', 'venue', 'table', 'date', 'time', 'status'],
  'status',
)
define(
  'events',
  'Events',
  'Event',
  Flower2,
  front,
  [
    ['name', 'Event'],
    guest,
    phone,
    ['venue', 'Venue', 'Grand Ballroom|Terrace Hall|Garden lawn'],
    date,
    time,
    ['duration', 'Minutes', 'count'],
    pax,
    ['quote', 'Quote (₹)', 'amount'],
    ['advance', 'Deposit (₹)', 'amount'],
    ['status', 'Status', 'Enquiry|Tentative|Confirmed|Completed|Cancelled'],
    notes,
  ],
  ['name', 'venue', 'date', 'numberOfGuests', 'quote', 'status'],
  'status',
)
define(
  'supplies',
  'Supplies',
  'Stock item',
  Package,
  'Manager Housekeeping',
  [
    ['name', 'Item'],
    ['location', 'Location'],
    ['quantity', 'On hand', 'amount'],
    ['threshold', 'Reorder point', 'amount'],
    ['measure', 'Unit'],
    notes,
  ],
  ['name', 'location', 'quantity', 'measure', 'threshold'],
)
group = 'Commercial'
define(
  'ledger',
  'Payments & folios',
  'Entry',
  Receipt,
  front,
  [
    ['booking', 'Reservation', 'booking'],
    date,
    ['type', 'Type', 'Payment|Charge|Refund'],
    ['amount', 'Amount (₹)', 'positive'],
    ['method', 'Method', 'Cash|UPI|Card terminal|Bank transfer|Room charge'],
    ['reference', 'Reference or description'],
  ],
  ['booking', 'type', 'amount', 'method', 'date', 'reference'],
  undefined,
  true,
)
define('reports', 'Reports', 'Reports', ChartNoAxesCombined, 'Manager')
define(
  'rates',
  'Rate plans',
  'Rate plan',
  Tags,
  'Manager',
  [
    ['name', 'Plan'],
    category,
    ['from', 'First night', 'date'],
    ['until', 'End (exclusive)', 'date'],
    ['rate', 'Nightly rate (₹)', 'amount'],
    ['status', 'Status', 'Active|Paused'],
    notes,
  ],
  ['name', 'category', 'from', 'until', 'rate', 'status'],
  'status',
)
group = 'Property'
define(
  'rooms',
  'Room types',
  'Room type',
  Building2,
  'Manager',
  [
    ['name', 'Room name'],
    ['shortName', 'Short name'],
    ['pricePerNight', 'Nightly rate (₹)', 'amount'],
    ['maxOccupancy', 'Max guests', 'count'],
    ['bedType', 'Bed type'],
    ['size', 'Floor area'],
    ['description', 'Description', 'area'],
    img,
    ['images', 'Gallery URLs', 'urls', 'optional'],
    ['amenities', 'Amenities', 'list', 'optional'],
    ['highlights', 'Highlights', 'list', 'optional'],
    ['popular', 'Featured', 'check'],
  ],
  ['name', 'pricePerNight', 'bedType', 'size', 'maxOccupancy'],
)
define(
  'menu',
  'Food menu',
  'Dish',
  ShoppingBag,
  'Manager',
  [
    ['name', 'Dish'],
    ['course', 'Course', 'Breakfast|Starters|Mains|Breads|Drinks|Desserts'],
    ['price', 'Price (₹)', 'amount'],
    ['diet', 'Type', 'Vegetarian|Non-vegetarian|Vegan'],
    ['ingredients', 'Ingredients & allergens', 'area'],
    img,
    ['status', 'Status', 'Available|Sold out|Hidden'],
  ],
  ['name', 'course', 'price', 'diet', 'status'],
  'status',
)
define(
  'gallery',
  'Gallery',
  'Photograph',
  Images,
  'Manager',
  [
    ['caption', 'Caption'],
    ['category', 'Collection'],
    ['url', 'Photo', 'image'],
    ['alt', 'Alternative text'],
    ['order', 'Display order', 'amount'],
  ],
  ['caption', 'category', 'order'],
)
define(
  'siteImages',
  'Visual editor',
  'Site imagery',
  PanelsTopLeft,
  'Manager',
  [
    ['highlight0', 'First highlight', 'image'],
    ['highlight1', 'Second highlight', 'image'],
    ['highlight2', 'Third highlight', 'image'],
  ],
  ['highlight0'],
)
define(
  'hotelInfo',
  'Property details',
  'Property details',
  Settings,
  'Manager',
  [
    ['name', 'Property name'],
    ['tagline', 'Tagline'],
    ['description', 'About', 'area'],
    ['contact.phone', 'Phone numbers', 'list'],
    ['contact.email', 'Email', 'email'],
    ['contact.website', 'Website', 'url', 'optional'],
    ['address.line1', 'Address'],
    ['address.line2', 'Address line 2', 'text', 'optional'],
    ['address.city', 'City'],
    ['address.state', 'State'],
    ['address.pincode', 'Postal code'],
    ['social.facebook', 'Facebook', 'url', 'optional'],
    ['social.instagram', 'Instagram', 'url', 'optional'],
    ['social.twitter', 'X', 'url', 'optional'],
  ],
  ['name', 'tagline'],
)
define(
  'aurigaStaff',
  'Team access',
  'Staff access',
  ShieldCheck,
  '',
  [
    ['uid', 'Firebase user ID'],
    ['name', 'Staff name'],
    ['role', 'Role', 'Reception|Housekeeping|Manager'],
    ['status', 'Status', 'Active|Suspended'],
  ],
  ['name', 'role', 'status'],
  'status',
)
define(
  'audit',
  'Activity log',
  'Activity',
  History,
  'Manager',
  [
    ['action', 'Action'],
    ['record', 'Record'],
    ['actor', 'Staff ID'],
    ['at', 'Recorded', 'timestamp'],
  ],
  ['action', 'record', 'actor', 'at'],
  undefined,
  true,
)
export const allowed = (key: string, role: string) =>
  role === 'Owner' || specs[key].roles.split(' ').includes(role)
export const canRead = (k: string, role: string) =>
  allowed(k, role) || k === 'rooms' || (k === 'rates' && role === 'Reception')
export const keys = Object.keys(specs).filter((k) => specs[k].fields.length)
export const empty = (): Data => Object.fromEntries(keys.map((k) => [k, []]))
export const active = (r: Row) => ['Confirmed', 'Checked in', 'Checked out'].includes(r.status)
export const occupied = (r: Row, date: string) =>
  active(r) && r.checkInDate <= date && r.checkOutDate > date
export const lodging = (r: Row) => Math.round(r.rate * days(r.checkInDate, r.checkOutDate) * 100) / 100
export function folio(r: Row, d: Data) {
  const list = d.ledger.filter((l) => l.booking === r.id)
  const sum = (type: string) => list.reduce((a, l) => a + (l.type === type ? Number(l.amount) : 0), 0)
  const paid = sum('Payment') - sum('Refund'),
    total = (active(r) ? lodging(r) : 0) + sum('Charge')
  return { total, paid, balance: Math.round((total - paid) * 100) / 100, list }
}
export const find = (d: Data, k: string, id: string) => d[k]?.find((r) => r.id === id)
export const refNo = (s: string) => 'AR-' + s.slice(-6).toUpperCase()
export function quote(d: Data, r: Row) {
  const category = find(d, 'inventory', r.unit)?.category
  const price = Number(find(d, 'rooms', category)?.pricePerNight || 0)
  const n = days(r.checkInDate, r.checkOutDate)
  if (!(n > 0 && n <= 365)) return price
  let total = 0
  for (let i = 0; i < n; i++) {
    const day = add(r.checkInDate, i)
    total += Number(
      d.rates.find(
        (t) => t.category === category && t.status === 'Active' && t.from <= day && day < t.until,
      )?.rate ?? price,
    )
  }
  return Math.round((total * 100) / n) / 100
}
export function validate(d: Data, k: string, r: Row, old?: Row) {
  const others = d[k].filter((t) => t.id !== r.id)
  if (
    ['reservations', 'inquiries'].includes(k) &&
    !(days(r.checkInDate, r.checkOutDate) > 0 && days(r.checkInDate, r.checkOutDate) <= 365)
  )
    return 'Choose a stay between 1 and 365 nights.'
  if (k === 'inventory' && others.some((t) => t.number.toLowerCase() === r.number.toLowerCase()))
    return 'This room number is already in use.'
  if (
    k === 'inventory' &&
    r.status === 'Maintenance' &&
    d.reservations.some((t) => t.unit === r.id && active(t) && t.checkOutDate > today())
  )
    return 'Move future and current stays first.'
  if (k === 'reservations') {
    const u = find(d, 'inventory', r.unit),
      cat = find(d, 'rooms', u?.category)
    if (!u || !cat) return 'Choose a room with a valid room type.'
    if (active(r) && r.numberOfGuests > cat.maxOccupancy)
      return 'Room capacity is ' + cat.maxOccupancy + '.'
    if (active(r) && u.status === 'Maintenance') return 'This room is out of service.'
    if (
      active(r) &&
      others.some(
        (t) =>
          active(t) &&
          t.unit === r.unit &&
          r.checkInDate < t.checkOutDate &&
          r.checkOutDate > t.checkInDate,
      )
    )
      return 'This room already has a reservation on those dates.'
    if (r.status === 'Checked in' && (r.checkInDate > today() || r.checkOutDate <= today()))
      return 'The stay must include today to check in.'
    if (r.status === 'Checked in' && old?.status !== 'Checked in' && u.status !== 'Ready')
      return 'Housekeeping must mark this room ready first.'
    if (
      old?.status === 'Checked in' &&
      (old.unit !== r.unit || !['Checked in', 'Checked out'].includes(r.status))
    )
      return 'Check out the current stay before moving or cancelling it.'
    if (old?.status === 'Checked out') return 'This stay has already closed.'
    if (r.status === 'Checked out' && (old?.status !== 'Checked in' || folio(r, d).balance !== 0))
      return 'Check in and settle the balance before checkout.'
    if (r.status === 'Checked out' && r.checkOutDate > today())
      return 'Adjust the departure date for early checkout.'
    if (r.status === 'Checked in' && others.some((t) => t.unit === r.unit && t.status === 'Checked in'))
      return 'The previous guest has not checked out.'
    if (r.inquiryId && others.some((t) => t.inquiryId === r.inquiryId && active(t)))
      return 'This enquiry is already booked.'
  }
  if (
    k === 'rates' &&
    (r.from >= r.until ||
      (r.status === 'Active' &&
        others.some(
          (t) =>
            t.status === 'Active' && r.category === t.category && t.from < r.until && t.until > r.from,
        )))
  )
    return 'Use an end date after the first night and avoid overlapping active plans.'
  if (k === 'ledger') {
    const b = find(d, 'reservations', r.booking)
    if (!b || b.status === 'Checked out') return 'Choose an open folio.'
    if (r.type === 'Refund' && r.amount > folio(b, d).paid)
      return 'A refund cannot exceed payments received.'
  }
  if (['events', 'dining'].includes(k)) {
    if (r.duration > 1440) return 'Duration cannot exceed one day.'
    const start = (x: Row) => Date.parse(x.date + 'T' + x.time + ':00+05:30') / 60000
    if (
      !['Cancelled', 'Enquiry'].includes(r.status) &&
      others.some(
        (t) =>
          !['Cancelled', 'Enquiry'].includes(t.status) &&
          t.venue === r.venue &&
          String(t.table).trim().toLowerCase() === String(r.table).trim().toLowerCase() &&
          start(t) < start(r) + r.duration &&
          start(t) + t.duration > start(r),
      )
    )
      return 'That space is already reserved at this time.'
    if (r.advance > r.quote) return 'Deposit cannot exceed the quote.'
  }
  if (k === 'aurigaStaff' && (!/^[A-Za-z0-9_-]{1,128}$/.test(r.uid) || old?.role === 'Owner'))
    return 'Check the Firebase user ID. Owner access is protected.'
}

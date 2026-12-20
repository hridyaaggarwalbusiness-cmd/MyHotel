import { add, empty, today, Row, active, lodging } from './model'
export function demo() {
  const d = empty(),
    now = today(),
    date = (i: number) => add(now, i),
    names = [
      'Ananya Mehta',
      'Kabir Malhotra',
      'Rhea Kapoor',
      'Vikram Singh',
      'Priya Shah',
      'Arjun Rao',
      'Sara Khan',
      'Aryan Joshi',
      'Devika Sen',
      'Nikhil Patel',
      'Shreya Kumar',
      'Samarth Iyer',
      'Aisha Batra',
      'Yash Agarwal',
      'Ira Sethi',
      'Neel Jain',
      'Tara Bose',
      'Rohan Verma',
      'Anika Gupta',
      'Rajiv Kapoor',
      'Pooja Sharma',
      'Akash Sinha',
      'Kanika Roy',
      'Dhruv Das',
      'Ishan Nair',
      'Meera Kaur',
      'Anil Anand',
      'Vani Mishra',
      'Rani Gill',
      'Diya Bhatt',
      'Ajay Rao',
      'Kavita Reddy',
    ]
  const staff = ['Kavya', 'Mehul', 'Asha', 'Ravi']
  d.rooms = ['Deluxe Room', 'Premier Suite', 'Executive Suite', 'Presidential Villa'].map((name, i) => ({
    id: 'cat' + i,
    name,
    shortName: name.split(' ')[0],
    maxOccupancy: [2, 3, 3, 4][i],
    pricePerNight: [6500, 9800, 13500, 22000][i],
    bedType: 'King',
    size: [320, 460, 620, 1100][i] + ' sq ft',
    description: [
      'Garden views and a reading alcove',
      'Marble bath and sitting room',
      'A private lake terrace',
      'Private dining and a lounge',
    ][i],
    image: '/rooms/room-' + ['deluxe', 'premier', 'executive', 'presidential'][i] + '.jpg',
    amenities: ['Wi-Fi', 'Breakfast'],
  }))
  d.guests = names.map((fullName, i) => ({
    id: 'guest' + i,
    fullName,
    mobileNumber: '00000' + String(10000 + i),
    email: 'guest' + i + '@example.com',
    city: ['Jaipur', 'Delhi', 'Pune', 'Mumbai'][i % 4],
  }))
  d.inventory = names.map((_, i) => ({
    id: 'room' + i,
    number: String(101 + Math.floor(i / 8) * 100 + (i % 8)),
    category: 'cat' + (i % 8 < 4 ? 0 : i % 8 < 6 ? 1 : i % 8 === 6 ? 2 : 3),
    floor: 'Level ' + (1 + Math.floor(i / 8)),
    assigned: staff[i % 4],
    status:
      i < 24
        ? 'Ready'
        : ['Cleaning', 'Dirty', 'Dirty', 'Inspection', 'Cleaning', 'Dirty', 'Ready', 'Maintenance'][
            i - 24
          ],
  }))
  let seq = 1000
  function book(i: number, a: number, b: number, status: string, p: number) {
    const g = d.guests[p % names.length],
      room = d.inventory[i],
      rate = d.rooms.find((c) => c.id === room.category)!.pricePerNight
    const r: Row = {
      ...g,
      id: String(++seq),
      status,
      rate,
      unit: room.id,
      checkInDate: date(a),
      checkOutDate: date(b),
      numberOfGuests: 2,
      source: ['Direct', 'OTA', 'Agent', 'Phone'][i % 4],
    }
    d.reservations.push(r)
    if (active(r) && status !== 'Confirmed')
      d.ledger.push({
        id: 'p' + seq,
        booking: r.id,
        type: 'Payment',
        amount: status === 'Checked out' || b === 0 ? lodging(r) : rate,
        method: ['UPI', 'Card terminal', 'Cash'][seq % 3],
        date: date(a),
        reference: 'Sample ' + seq,
      })
  }
  for (let i = 0; i < 32; i++) {
    for (let t = -37; t < -6; t += 4) {
      if ((i * 23 + Math.abs(t) * 9) % 32 < 15 + Math.round(7 * Math.sin(t)) + Math.floor((t + 37) / 5))
        book(i, t, t + 2 + (i % 3), 'Checked out', i + Math.abs(t))
    }
    if (i < 6) book(i, 0, 2 + (i % 4), 'Confirmed', i)
    else if (i < 19) book(i, -1 - (i % 3), 1 + (i % 4), 'Checked in', i)
    else if (i < 24) book(i, -3, 0, 'Checked in', i)
    if (i % 3 === 0) book(i, 6 + (i % 5), 9 + (i % 5), 'Confirmed', i + 5)
  }
  d.inquiries = d.guests
    .slice(11, 16)
    .map((g, i) => ({
      ...g,
      status: 'pending',
      checkInDate: date(2 + i),
      checkOutDate: date(5 + i),
      numberOfGuests: 2,
      roomCategory: d.rooms[i % 4].name,
      inquiryNumber: 'EN-' + i,
    }))
  d.contact_messages = [
    {
      id: 'msg',
      name: names[9],
      email: 'guest9@example.com',
      subject: 'Airport pickup',
      message: 'Could we arrange a pickup on arrival?',
      status: 'New',
    },
  ]
  d.tasks = ['Fresh towels', 'Repair AC', 'Prepare welcome tray', 'Inspect pool lights'].map(
    (name, i) => ({
      id: 's' + i,
      name,
      location: ['Room 202', 'Room 408', 'Lobby', 'Pool'][i],
      type: i % 2 ? 'Maintenance' : 'Housekeeping',
      priority: i === 1 ? 'Urgent' : 'Normal',
      assigned: staff[i],
      date: now,
      status: i === 0 ? 'In progress' : 'Open',
    }),
  )
  d.events = [
    {
      id: 'e1',
      ...{ fullName: names[9], mobileNumber: '0000010009' },
      name: 'Anniversary dinner',
      venue: 'Terrace Hall',
      date: date(2),
      time: '19:00',
      duration: 180,
      numberOfGuests: 65,
      quote: 160000,
      advance: 25000,
      status: 'Confirmed',
    },
  ]
  d.dining = names
    .slice(4, 8)
    .map((fullName, i) => ({
      id: 't' + i,
      fullName,
      mobileNumber: '000001000' + (4 + i),
      venue: 'The Pavilion',
      date: now,
      table: 'T' + (i + 1),
      time: '19:30',
      duration: 90,
      numberOfGuests: 2 + i,
      status: 'Booked',
    }))
  d.supplies = ['Bath towels', 'Bed sheets', 'Shampoo'].map((name, i) => ({
    id: 'sku' + i,
    name,
    quantity: [88, 37, 12][i],
    measure: 'pieces',
    threshold: 20,
    location: 'Store',
  }))
  d.gallery = d.rooms.map((r, i) => ({
    id: r.id,
    url: r.image,
    caption: r.name,
    alt: r.name,
    category: 'Rooms',
    order: i,
  }))
  d.menu = ['Paneer tikka', 'Dal makhani', 'Garlic naan', 'Gulab jamun'].map((name, i) => ({
    id: 'dish' + i,
    name,
    course: ['Starters', 'Mains', 'Breads', 'Desserts'][i],
    price: [360, 340, 110, 180][i],
    diet: 'Vegetarian',
    status: 'Available',
    ingredients: [
      'Paneer and bell peppers · milk',
      'Lentils and cream · milk',
      'Flour and butter · wheat, milk',
      'Milk solids and rose syrup · milk',
    ][i],
  }))
  d.rates = [
    {
      id: 'promo',
      name: 'Garden escape',
      category: 'cat0',
      from: date(7),
      until: date(16),
      rate: 5900,
      status: 'Active',
    },
  ]
  d.hotelInfo = [
    {
      id: 'main',
      name: 'Auriga Resorts',
      tagline: 'At home in the City of Lakes',
      description: 'A courtyard retreat in Rajasthan.',
      address: { line1: 'Lakefront', city: 'Udaipur', state: 'Rajasthan', pincode: '313001' },
      contact: { phone: ['0000010011'], email: 'stay@example.com' },
    },
  ]
  d.siteImages = [
    {
      id: 'main',
      highlight0: d.rooms[0].image,
      highlight1: '/rooms/dining-pavilion.jpg',
      highlight2: '/rooms/event-ballroom.jpg',
    },
  ]
  d.aurigaStaff = [{ id: 'sample', name: 'Aarav Singh', uid: 'sample', role: 'Owner', status: 'Active' }]
  return d
}

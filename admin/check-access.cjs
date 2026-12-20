const { initializeApp } = require('firebase/app')
const {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  connectFirestoreEmulator,
  getFirestore,
} = require('firebase/firestore')
const projectId = 'demo-auriga'
function user(uid) {
  const db = getFirestore(initializeApp({ projectId }, uid))
  const token =
    uid === 'none'
      ? undefined
      : { mockUserToken: { sub: uid, user_id: uid, firebase: { sign_in_provider: 'password' } } }
  connectFirestoreEmulator(db, '127.0.0.1', 8765, token)
  return db
}
async function test() {
  const signed = user('ownerId'),
    unauth = user('none'),
    unknown = user('unknownId'),
    house = user('cleanId')
  const seed = async (key, role) => {
    const r = await fetch(
      'http://127.0.0.1:8765/v1/projects/demo-auriga/databases/(default)/documents/aurigaStaff/' + key,
      {
        method: 'PATCH',
        headers: { Authorization: 'Bearer owner', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: { role: { stringValue: role }, status: { stringValue: 'Active' } },
        }),
      },
    )
    if (!r.ok) throw Error(await r.text())
  }
  await seed('ownerId', 'Owner')
  await seed('cleanId', 'Housekeeping')
  async function deny(p) {
    try {
      await p
    } catch (e) {
      if (e.code === 'permission-denied') return
      throw e
    }
    throw Error('Request should be denied')
  }
  for (const db of [unauth, unknown, house])
    for (const k of ['reservations', 'ledger', 'inquiries', 'guests', 'contact_messages'])
      await deny(getDoc(doc(db, k, 'test')))
  await deny(
    setDoc(doc(unknown, 'aurigaStaff', 'unknownId'), {
      role: 'Manager',
      uid: 'unknownId',
      status: 'Active',
    }),
  )
  await deny(setDoc(doc(house, 'rooms', 'new'), { name: 'test' }))
  await deny(
    setDoc(doc(signed, 'aurigaStaff', 'ownerId'), {
      role: 'Manager',
      uid: 'ownerId',
      status: 'Suspended',
    }),
  )
  await setDoc(doc(unauth, 'contact_messages', 'msg' + Date.now()), {
    name: 'Test',
    email: 'example@example.com',
    subject: 'Question',
    message: 'Test',
    createdAt: serverTimestamp(),
    status: 'unread',
  })
  await setDoc(doc(unauth, 'inquiries', 'msg' + Date.now()), {
    fullName: 'Test',
    mobileNumber: '0000000000',
    checkInDate: '2027-01-02',
    checkOutDate: '2027-01-03',
    roomCategory: 'Deluxe',
    numberOfGuests: 2,
    status: 'pending',
    createdAt: serverTimestamp(),
  })
  await deny(setDoc(doc(unauth, 'inquiries', 'forged'), { status: 'confirmed' }))
  await deny(setDoc(doc(house, 'calendarLocks', 'unit-test'), { entries: {} }))
  await getDoc(doc(unauth, 'rooms', 'test'))
  await getDoc(doc(house, 'inventory', 'test'))
  await setDoc(doc(signed, 'rooms', 'test'), { name: 'test' })
  await setDoc(doc(signed, 'inventory', 'test'), { status: 'Ready' })
  await getDoc(doc(signed, 'reservations', 'test'))
  await getDoc(doc(signed, 'contact_messages', 'msg' + Date.now()))
  console.log('Access tests passed')
}
test()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })

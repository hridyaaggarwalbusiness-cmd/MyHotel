import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@/firebase/config'

export type InquiryStatus = 'pending' | 'confirmed' | 'rejected'

export interface InquiryFormData {
  fullName: string
  mobileNumber: string
  email: string
  checkInDate: string
  checkOutDate: string
  numberOfGuests: number
  roomCategory: string
  specialRequests?: string
  fcmToken?: string
}

export interface Inquiry extends InquiryFormData {
  id?: string
  status: InquiryStatus
  createdAt: Timestamp | null
  updatedAt?: Timestamp | null
  inquiryNumber?: string
}

const COLLECTION_NAME = 'inquiries'

function generateInquiryNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `NH-${timestamp}-${random}`
}

export const inquiryService = {
  async create(formData: InquiryFormData): Promise<{ id: string; inquiryNumber: string }> {
    const inquiryNumber = generateInquiryNumber()
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...formData,
      status: 'pending' as InquiryStatus,
      inquiryNumber,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
    return { id: docRef.id, inquiryNumber }
  },

  async getAll(): Promise<Inquiry[]> {
    const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Inquiry[]
  },

  async updateStatus(id: string, status: InquiryStatus): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id)
    await updateDoc(docRef, {
      status,
      updatedAt: serverTimestamp(),
    })
  },
}

export default inquiryService

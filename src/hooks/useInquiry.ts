import { useState } from 'react'
import { inquiryService, InquiryFormData } from '@/services/inquiryService'
import { requestFCMToken } from '@/utils/notifications'
import { saveInquiryId } from '@/hooks/useInquiryStatus'

interface UseInquiryReturn {
  isSubmitting: boolean
  isSuccess: boolean
  error: string | null
  inquiryNumber: string | null
  submitInquiry: (data: InquiryFormData) => Promise<void>
  reset: () => void
}

export function useInquiry(): UseInquiryReturn {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [inquiryNumber, setInquiryNumber] = useState<string | null>(null)

  const submitInquiry = async (data: InquiryFormData) => {
    setIsSubmitting(true)
    setError(null)

    try {
      const fcmToken = await requestFCMToken().catch(() => null)
      const result = await inquiryService.create({ ...data, fcmToken: fcmToken ?? undefined })
      saveInquiryId(result.id)
      setInquiryNumber(result.inquiryNumber)
      setIsSuccess(true)
    } catch (err) {
      console.error('Error submitting inquiry:', err)
      setError('Failed to submit inquiry. Please try again or contact us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const reset = () => {
    setIsSuccess(false)
    setError(null)
    setInquiryNumber(null)
  }

  return { isSubmitting, isSuccess, error, inquiryNumber, submitInquiry, reset }
}

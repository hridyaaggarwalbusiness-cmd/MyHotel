import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  max?: number
  size?: number
  className?: string
}

export default function StarRating({ rating, max = 5, size = 16, className = '' }: StarRatingProps) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'text-gold-400 fill-gold-400' : 'text-gray-300 fill-gray-200'}
        />
      ))}
    </div>
  )
}

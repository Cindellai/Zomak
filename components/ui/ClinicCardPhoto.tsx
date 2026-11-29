import Image from 'next/image'
import type { Location } from '@/data/site'

export function ClinicCardPhoto({
  location,
  sizes,
  className = ''
}: {
  location: Pick<Location, 'cardImageUrl' | 'cardImageAlt'>
  sizes: string
  className?: string
}) {
  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden bg-cloud ${className}`}>
      <Image
        src={location.cardImageUrl}
        alt={location.cardImageAlt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  )
}

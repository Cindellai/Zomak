import Image from 'next/image'

const photos = [
  { name: 'entrance', alt: 'Griffin Road Med Clinic entrance beside Pharmasave' },
  { name: 'reception', alt: 'Reception staff member answering the phone beneath the Griffin Road Med Clinic sign' },
  { name: 'seating', alt: 'Blue chairs in a clinic seating area' },
  { name: 'exam-room-blue', alt: 'Examination table and diagnostic equipment in a blue exam room' },
  { name: 'exam-room-equipment', alt: 'Clinic room with an infant scale and blood pressure equipment' },
  { name: 'pharmacy', alt: 'Consultation room entrance inside the neighbouring pharmacy' }
]

export function GriffinRoadGallery() {
  return (
    <section aria-labelledby="griffin-road-photos" className="bg-white px-5 py-14 sm:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto max-w-[1400px]">
        <h2 id="griffin-road-photos" className="font-serif text-[32px] font-normal leading-tight text-ink sm:text-[42px]">
          Gallery
        </h2>
        <ul
          tabIndex={0}
          className="mt-7 grid snap-x snap-mandatory auto-cols-[86%] grid-flow-col gap-3 overflow-x-auto [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-text sm:snap-none sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-2 sm:gap-4 sm:overflow-visible lg:grid-cols-3"
        >
          {photos.map(({ name, alt }) => (
            <li key={name} className="relative aspect-[3/2] snap-start overflow-hidden rounded-xl bg-cloud">
              <Image
                src={`/images/locations/griffin-road-photo-${name}.webp`}
                alt={alt}
                fill
                sizes="(max-width: 639px) 86vw, (max-width: 1023px) 50vw, (max-width: 1527px) 33vw, 460px"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

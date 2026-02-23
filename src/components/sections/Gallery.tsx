import { useState } from 'react'
import SectionWrapper from '../shared/SectionWrapper'
import ScrollReveal from '../shared/ScrollReveal'
import Lightbox from './Lightbox'

const galleryImages = [
  { src: '/images/spread-1.jpg', alt: 'Interior spread — Axolotl page' },
  { src: '/images/spread-2.jpg', alt: 'Interior spread — Butterfly page' },
  { src: '/images/spread-3.jpg', alt: 'Interior spread — Dolphin page' },
  { src: '/images/spread-4.jpg', alt: 'Interior spread — Bear page' },
  { src: '/images/spread-5.jpg', alt: 'Interior spread — Starfish page' },
]

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <SectionWrapper id="gallery">
      <ScrollReveal>
        <div className="text-center">
          <h2 className="font-serif text-4xl font-bold text-terracotta">
            Inside the Book
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-charcoal/70">
            Beautiful watercolor illustrations bring each animal's superpower to life.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((img, i) => (
          <ScrollReveal key={i}>
            <button
              onClick={() => setLightboxIndex(i)}
              className="group w-full overflow-hidden rounded-xl bg-peach/30 shadow-md transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-coral"
            >
              <div className="aspect-[4/3] transition-transform duration-300 group-hover:scale-105">
                <div className="flex h-full items-center justify-center text-charcoal/30">
                  <span className="text-sm">{img.alt}</span>
                </div>
              </div>
            </button>
          </ScrollReveal>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length)
          }
          onNext={() =>
            setLightboxIndex((lightboxIndex + 1) % galleryImages.length)
          }
        />
      )}
    </SectionWrapper>
  )
}

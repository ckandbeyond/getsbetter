import { useEffect, useCallback } from 'react'

interface LightboxProps {
  images: { src: string; alt: string }[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    },
    [onClose, onPrev, onNext]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  const image = images[currentIndex]

  return (
    <div
      className="lightbox-overlay fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/80"
      onClick={onClose}
      role="dialog"
      aria-label="Image lightbox"
    >
      <div
        className="relative mx-4 max-h-[85vh] max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-cream/80 transition-colors hover:text-cream"
          aria-label="Close lightbox"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Image placeholder */}
        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-cream shadow-2xl">
          <div className="flex h-full items-center justify-center text-charcoal/40">
            <span>{image.alt}</span>
          </div>
        </div>

        {/* Navigation */}
        <button
          onClick={onPrev}
          className="absolute left-0 top-1/2 -translate-x-14 -translate-y-1/2 rounded-full bg-cream/20 p-2 text-cream transition-colors hover:bg-cream/40"
          aria-label="Previous image"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          onClick={onNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 rounded-full bg-cream/20 p-2 text-cream transition-colors hover:bg-cream/40"
          aria-label="Next image"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18l6-6-6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Counter */}
        <p className="mt-4 text-center text-sm text-cream/60">
          {currentIndex + 1} / {images.length}
        </p>
      </div>
    </div>
  )
}

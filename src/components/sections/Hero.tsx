import Button from '../shared/Button'
import { book } from '../../data/book'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-6"
    >
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, var(--color-peach) 0%, transparent 50%),
                            radial-gradient(circle at 80% 30%, var(--color-honey) 0%, transparent 40%)`,
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 py-24 md:flex-row md:gap-16">
        {/* Book Cover */}
        <div className="flex-shrink-0 md:w-1/2">
          <div className="animate-float mx-auto max-w-sm">
            <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-peach/50 shadow-2xl">
              {/* Placeholder for book cover image */}
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <span className="font-hand text-6xl text-coral">IGB</span>
                <p className="mt-4 font-serif text-xl text-terracotta">
                  {book.title}
                </p>
                <p className="mt-2 text-sm text-charcoal/50">
                  Book cover image
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Title & CTAs */}
        <div className="text-center md:w-1/2 md:text-left">
          <h1 className="font-serif text-5xl font-bold leading-tight text-terracotta md:text-6xl lg:text-7xl">
            {book.title}
          </h1>
          <p className="mt-4 font-hand text-2xl text-coral/80 md:text-3xl">
            {book.subtitle}
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal/70">
            A heartwarming children's picture book by{' '}
            <span className="font-semibold text-charcoal">{book.author}</span>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <Button href="#purchase" size="lg">
              Buy the Book
            </Button>
            <Button href="#about" variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-charcoal/30"
        >
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  )
}

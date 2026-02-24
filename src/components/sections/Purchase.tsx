import SectionWrapper from '../shared/SectionWrapper'
import ScrollReveal from '../shared/ScrollReveal'
import Button from '../shared/Button'
import { book } from '../../data/book'

const GUMROAD_URL = 'https://chaithanyakamath.gumroad.com/l/itgetsbetter'

export default function Purchase() {
  return (
    <SectionWrapper id="purchase">
      <ScrollReveal>
        <div className="flex flex-col items-center gap-12 md:flex-row md:justify-center md:gap-16">
          {/* Book cover */}
          <div className="flex-shrink-0">
            <img
              src="/images/it-gets-better-cover.png"
              alt="It Gets Better — book cover"
              className="aspect-[3/4] w-64 rounded-2xl object-cover shadow-xl"
            />
          </div>

          {/* Purchase details */}
          <div className="max-w-md text-center md:text-left">
            <h2 className="font-serif text-4xl font-bold text-terracotta">
              Get Your Copy
            </h2>
            <p className="mt-4 text-lg text-charcoal/70">
              {book.format} &middot; {book.pages} pages &middot; Ages {book.ageRange}
            </p>
            <p className="mt-6 font-serif text-4xl font-bold text-coral">
              &euro;{book.price.toFixed(2)}
            </p>
            <p className="mt-1 text-sm text-charcoal/50">
              Free shipping within Europe
            </p>

            <div className="mt-8">
              <Button
                href={GUMROAD_URL}
                size="lg"
                className="w-full md:w-auto"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy Now
              </Button>
            </div>

            <p className="mt-6 text-xs text-charcoal/40">
              Secure checkout powered by Gumroad. Shipping address collected at checkout.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  )
}

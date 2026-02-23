import SectionWrapper from '../shared/SectionWrapper'
import ScrollReveal from '../shared/ScrollReveal'

export default function AboutAuthor() {
  return (
    <SectionWrapper id="author">
      <ScrollReveal>
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Text */}
          <div className="order-2 md:order-1">
            <h2 className="font-serif text-4xl font-bold text-terracotta">
              About the Author
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
              Agnya Kamath is a burn survivor, author, and advocate based in Berlin.
              At just a few months old, she experienced severe burns that would shape
              her journey in profound ways.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/70">
              Growing up, Agnya discovered that the very things that made her feel
              different were actually her greatest strengths. She wrote{' '}
              <em className="font-serif text-terracotta">It Gets Better</em> to share
              this message with every child who has ever felt different — that their
              scars tell stories of incredible resilience and hidden superpowers.
            </p>
            <blockquote className="mt-6 border-l-4 border-coral/40 pl-4">
              <p className="font-hand text-xl text-coral">
                "Every child who has been through something tough carries a superpower
                they don't even know about yet."
              </p>
              <cite className="mt-2 block text-sm text-charcoal/50">
                — Agnya Kamath
              </cite>
            </blockquote>
          </div>

          {/* Author photo placeholder */}
          <div className="order-1 md:order-2">
            <div className="mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-2xl bg-peach/50 shadow-lg">
              <div className="flex h-full items-center justify-center text-charcoal/30">
                <span className="text-sm">Author photo</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  )
}

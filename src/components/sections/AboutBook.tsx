import SectionWrapper from '../shared/SectionWrapper'
import ScrollReveal from '../shared/ScrollReveal'
import { book } from '../../data/book'

export default function AboutBook() {
  return (
    <SectionWrapper id="about" alt>
      <ScrollReveal>
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Illustration previews */}
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={`/images/interior-page-${i}.png`}
                alt={`Interior page ${i} from It Gets Better`}
                className="aspect-square rounded-xl object-cover shadow-md"
                loading="lazy"
              />
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="font-serif text-4xl font-bold text-terracotta">
              About the Book
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
              {book.description}
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/70">
              {book.longDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-charcoal/60">
              <span>
                <strong className="text-charcoal/80">Format:</strong> {book.format}
              </span>
              <span>
                <strong className="text-charcoal/80">Pages:</strong> {book.pages}
              </span>
              <span>
                <strong className="text-charcoal/80">Age:</strong> {book.ageRange}
              </span>
              <span>
                <strong className="text-charcoal/80">ISBN:</strong> {book.isbn}
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  )
}

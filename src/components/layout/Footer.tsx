import { book } from '../../data/book'

export default function Footer() {
  return (
    <footer className="bg-charcoal px-6 py-12 text-cream/80">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-hand text-2xl text-cream">It Gets Better</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/60">
              A children's picture book about the superpowers hidden in every scar.
            </p>
          </div>

          {/* Book Info */}
          <div>
            <h4 className="mb-3 font-serif text-lg font-semibold text-cream">
              Book Details
            </h4>
            <ul className="space-y-1 text-sm text-cream/60">
              <li>Author: {book.author}</li>
              <li>ISBN: {book.isbn}</li>
              <li>Published: {book.publishDate}</li>
              <li>Pages: {book.pages}</li>
              <li>Format: {book.format}</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 font-serif text-lg font-semibold text-cream">
              Get in Touch
            </h4>
            <ul className="space-y-1 text-sm text-cream/60">
              <li>
                <a
                  href="mailto:hello@getsbetter.org"
                  className="transition-colors hover:text-coral"
                >
                  hello@getsbetter.org
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/itgetsbetter.book"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-coral"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 text-center text-xs text-cream/40">
          <p>&copy; {new Date().getFullYear()} Agnya Kamath. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

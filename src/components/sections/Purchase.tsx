import { useState, useEffect } from 'react'
import SectionWrapper from '../shared/SectionWrapper'
import ScrollReveal from '../shared/ScrollReveal'
import Button from '../shared/Button'
import { book } from '../../data/book'
import { redirectToCheckout, stripeConfigured } from '../../lib/stripe'

export default function Purchase() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Check URL params for success/cancel
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('success') === 'true') {
      setMessage({
        type: 'success',
        text: 'Thank you for your purchase! You\'ll receive a confirmation email shortly.',
      })
      window.history.replaceState({}, '', window.location.pathname)
    }
    if (params.get('canceled') === 'true') {
      setMessage({
        type: 'error',
        text: 'Order was canceled. Feel free to try again when you\'re ready.',
      })
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [])

  async function handleBuy() {
    if (!stripeConfigured) {
      setMessage({
        type: 'error',
        text: 'Online ordering coming soon! In the meantime, please contact us at hello@getsbetter.org.',
      })
      return
    }

    setLoading(true)
    setMessage(null)
    const result = await redirectToCheckout()
    if (result?.error) {
      setMessage({ type: 'error', text: result.error })
    }
    setLoading(false)
  }

  return (
    <SectionWrapper id="purchase" alt>
      <ScrollReveal>
        <div className="flex flex-col items-center gap-12 md:flex-row md:justify-center md:gap-16">
          {/* Book cover */}
          <div className="flex-shrink-0">
            <div className="aspect-[3/4] w-64 overflow-hidden rounded-2xl bg-cream shadow-xl">
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <span className="font-hand text-5xl text-coral">IGB</span>
                <p className="mt-3 font-serif text-lg text-terracotta">
                  {book.title}
                </p>
              </div>
            </div>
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
              <Button onClick={handleBuy} size="lg" className="w-full md:w-auto">
                {loading ? 'Redirecting...' : 'Buy Now'}
              </Button>
            </div>

            {message && (
              <div
                className={`mt-4 rounded-lg p-4 text-sm ${
                  message.type === 'success'
                    ? 'bg-sage/10 text-sage'
                    : 'bg-coral/10 text-coral'
                }`}
              >
                {message.text}
              </div>
            )}

            <p className="mt-6 text-xs text-charcoal/40">
              Secure checkout powered by Stripe. Shipping address collected at checkout.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  )
}

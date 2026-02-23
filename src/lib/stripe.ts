export const stripeConfigured = !!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

export async function redirectToCheckout() {
  try {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })

    const { url, error } = await response.json()

    if (error) {
      console.error('Checkout error:', error)
      return { error }
    }

    if (url) {
      window.location.href = url
    }
  } catch (err) {
    console.error('Checkout error:', err)
    return { error: 'Something went wrong. Please try again.' }
  }
}

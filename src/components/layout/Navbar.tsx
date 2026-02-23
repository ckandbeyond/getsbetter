import { useEffect, useState } from 'react'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import MobileMenu from './MobileMenu'
import Button from '../shared/Button'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'superpowers', label: 'Superpowers' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'purchase', label: 'Buy' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useScrollSpy()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 shadow-sm backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#hero"
          className="font-hand text-2xl font-semibold text-terracotta"
        >
          It Gets Better
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'text-coral'
                  : 'text-charcoal/70 hover:text-coral'
              }`}
            >
              {link.label}
            </a>
          ))}
          <Button href="#purchase" size="sm">
            Buy Now
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-6 bg-charcoal transition-all ${
              mobileOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-charcoal transition-all ${
              mobileOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-charcoal transition-all ${
              mobileOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      <MobileMenu
        open={mobileOpen}
        links={NAV_LINKS}
        activeSection={activeSection}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  )
}

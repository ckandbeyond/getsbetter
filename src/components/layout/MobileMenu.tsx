import Button from '../shared/Button'

interface MobileMenuProps {
  open: boolean
  links: { id: string; label: string }[]
  activeSection: string
  onClose: () => void
}

export default function MobileMenu({
  open,
  links,
  activeSection,
  onClose,
}: MobileMenuProps) {
  if (!open) return null

  return (
    <div className="border-t border-peach bg-cream/98 backdrop-blur-sm md:hidden">
      <div className="flex flex-col gap-2 px-6 py-4">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={onClose}
            className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
              activeSection === link.id
                ? 'bg-peach text-coral'
                : 'text-charcoal/70 hover:bg-peach/50'
            }`}
          >
            {link.label}
          </a>
        ))}
        <div className="pt-2">
          <Button href="#purchase" onClick={onClose} className="w-full">
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  )
}

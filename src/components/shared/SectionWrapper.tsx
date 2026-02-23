interface SectionWrapperProps {
  id: string
  children: React.ReactNode
  className?: string
  alt?: boolean
}

export default function SectionWrapper({
  id,
  children,
  className = '',
  alt = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`px-6 py-20 md:py-28 ${alt ? 'bg-peach/40' : 'bg-cream'} ${className}`}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

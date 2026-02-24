interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  target?: string
  rel?: string
  className?: string
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  className = '',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variants = {
    primary:
      'bg-coral text-white hover:bg-terracotta focus:ring-coral shadow-lg hover:shadow-xl hover:-translate-y-0.5',
    secondary:
      'bg-sage text-white hover:bg-sage/90 focus:ring-sage shadow-lg hover:shadow-xl hover:-translate-y-0.5',
    outline:
      'border-2 border-coral text-coral hover:bg-coral hover:text-white focus:ring-coral',
  }

  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-base',
    lg: 'px-9 py-4 text-lg',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} target={target} rel={rel}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

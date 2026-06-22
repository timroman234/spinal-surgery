import { ReactNode } from 'react'
import Link from 'next/link'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-dark'
  href?: string
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const variantClasses = {
  primary:      'bg-cyan text-cta-text hover:bg-[#1591bf]',
  secondary:    'bg-navy text-white hover:bg-[#0d2e57]',
  outline:      'border border-white/30 text-white hover:bg-white/[0.06]',
  'outline-dark': 'border border-[#c5d0da] text-navy hover:bg-[#f0f4f8]',
}

const sizeClasses = {
  sm: 'text-[13px] px-4 py-[10px]',
  md: 'text-[14px] px-6 py-[13px]',
  lg: 'text-[15px] px-[26px] py-[15px]',
}

export default function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  size = 'lg',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-heading font-bold uppercase tracking-[.05em] rounded-btn transition-colors duration-150 no-underline whitespace-nowrap'
  const cls = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  if (href) return <Link href={href} className={cls}>{children}</Link>
  return <button className={cls}>{children}</button>
}

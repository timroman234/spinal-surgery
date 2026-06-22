import { ReactNode } from 'react'

interface SectionEyebrowProps {
  children: ReactNode
  color?: 'cyan' | 'blue'
  pill?: boolean
  className?: string
}

export default function SectionEyebrow({
  children,
  color = 'blue',
  pill = false,
  className = '',
}: SectionEyebrowProps) {
  const colorClass = color === 'cyan' ? 'text-cyan' : 'text-blue-accent'
  const pillClass = pill
    ? 'inline-block border border-cyan/40 rounded-pill px-[14px] py-[7px] text-cyan text-[11.5px] font-semibold tracking-[.16em]'
    : 'text-[12px] font-bold tracking-[.14em]'

  return (
    <div
      className={`font-heading uppercase ${colorClass} ${pillClass} ${className}`}
    >
      {children}
    </div>
  )
}

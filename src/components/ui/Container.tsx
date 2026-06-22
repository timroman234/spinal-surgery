import { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  wide?: boolean
  className?: string
}

export default function Container({ children, wide = false, className = '' }: ContainerProps) {
  const maxW = wide ? 'max-w-[1128px]' : 'max-w-[680px]'
  return (
    <div className={`${maxW} mx-auto px-9 ${className}`}>
      {children}
    </div>
  )
}

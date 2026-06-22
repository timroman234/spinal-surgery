'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  { label: 'HOME', href: '/' },
  { label: 'YOUR CONSULTANT', href: '/consultant' },
  { label: 'SURGEON', href: '/surgeon', dropdown: true },
  { label: 'HOSPITALS', href: '/hospitals' },
  { label: 'RECOVERY', href: '/recovery' },
  { label: 'VIDEOS', href: '/videos' },
  { label: 'BLOG', href: '/blog' },
  { label: 'ABOUT', href: '/about', dropdown: true },
  { label: 'CONTACT', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-navy flex items-center justify-between px-9 h-16">
      {/* Logo */}
      <Link href="/" className="flex items-center shrink-0">
        <Image
          src="/images/logo-ssm.png"
          alt="Spinal Surgery México"
          width={130}
          height={50}
          style={{ height: 50, width: 'auto' }}
          priority
        />
      </Link>

      {/* Desktop nav */}
      <nav className="hidden lg:flex items-center gap-[17px]" aria-label="Main navigation">
        {navItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-[3px] font-heading font-semibold text-[12.5px] uppercase tracking-[.04em] no-underline transition-colors ${
                active ? 'text-cyan' : 'text-nav-text hover:text-white'
              }`}
            >
              {item.label}
              {item.dropdown && (
                <span className="text-[9px] opacity-70">▾</span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* CTA + mobile toggle */}
      <div className="flex items-center gap-4">
        <a
          href="tel:+17724198061"
          className="bg-cyan text-cta-text font-heading font-bold text-[13.5px] px-4 py-[10px] rounded-btn no-underline hover:bg-[#1591bf] transition-colors"
        >
          Call 1-772-419-8061
        </a>
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <span className="block w-6 h-[2px] bg-nav-text" />
          <span className="block w-6 h-[2px] bg-nav-text" />
          <span className="block w-6 h-[2px] bg-nav-text" />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="absolute top-16 left-0 right-0 bg-navy border-t border-white/10 flex flex-col lg:hidden z-40">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-9 py-4 font-heading font-semibold text-[13px] uppercase tracking-[.04em] no-underline border-b border-white/5 ${
                  active ? 'text-cyan' : 'text-nav-text'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      )}
    </header>
  )
}

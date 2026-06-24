import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { scrollToSelector } from '@/lib/scroll-to'

const navLinks = [
  { label: 'Pricing', href: '#consulting' },
  { label: 'Intelligence', href: '#capabilities' },
  { label: 'Outsourcing', href: '#services' },
]

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return

    if (reducedMotion) {
      gsap.set(navRef.current, { y: 0, opacity: 1 })
      return
    }

    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.5 }
    )
  }, [reducedMotion])

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()
    setMobileOpen(false)
    scrollToSelector(href)
  }

  const linkClassName =
    'text-sm font-light text-white/70 hover:text-white transition-colors duration-300 tracking-wide'

  return (
    <nav
      ref={navRef}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 md:gap-8 px-4 md:px-6 py-3 rounded-full border transition-all duration-700 expo-ease ${
        scrolled
          ? 'bg-white/10 border-white/20 backdrop-blur-xl'
          : 'bg-white/5 border-white/10 backdrop-blur-md'
      }`}
    >
      <a
        href="#"
        className="font-serif-display text-xl tracking-tight text-white"
        onClick={(e) => {
          e.preventDefault()
          setMobileOpen(false)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        GrowX
      </a>

      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleClick(e, link.href)}
            className={linkClassName}
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        onClick={(e) => handleClick(e, '#contact')}
        className="group relative overflow-hidden rounded-full bg-white text-black px-4 md:px-5 py-2 text-sm font-medium transition-all duration-600"
        style={{ transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)' }}
      >
        <span className="relative z-10 group-hover:text-white transition-colors duration-500">
          Get Started
        </span>
        <span
          className="absolute inset-0 bg-white rounded-full scale-0 group-hover:scale-150 transition-transform duration-700 origin-center"
          style={{ transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)' }}
        />
        <span className="absolute inset-0 bg-[#111] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </a>

      <button
        type="button"
        className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-full border border-white/20 text-white"
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-menu"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span
          className={`block h-px w-4 bg-white transition-transform duration-300 ${
            mobileOpen ? 'translate-y-[3.5px] rotate-45' : ''
          }`}
        />
        <span
          className={`block h-px w-4 bg-white transition-opacity duration-300 ${
            mobileOpen ? 'opacity-0' : ''
          }`}
        />
        <span
          className={`block h-px w-4 bg-white transition-transform duration-300 ${
            mobileOpen ? '-translate-y-[3.5px] -rotate-45' : ''
          }`}
        />
      </button>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="absolute top-[calc(100%+0.75rem)] left-0 right-0 rounded-2xl border border-white/15 bg-void/95 backdrop-blur-xl p-4 flex flex-col gap-1 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`${linkClassName} block px-3 py-2.5 rounded-lg hover:bg-white/5`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { scrollToSelector } from '@/lib/scroll-to'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = {
  Services: [
    { label: 'Brand Strategy', href: '#services' },
    { label: 'Digital Transformation', href: '#services' },
    { label: 'Market Intelligence', href: '#capabilities' },
    { label: 'Growth Roadmaps', href: '#consulting' },
    { label: 'Hiring Support', href: '#consulting' },
    { label: 'Government Grants', href: '#consulting' },
  ],
  Outsourcing: [
    { label: 'Website Development', href: '#services' },
    { label: 'Mobile Apps', href: '#services' },
    { label: 'Accounting Services', href: '#consulting' },
    { label: 'Legal Compliance', href: '#consulting' },
    { label: 'Content Creation', href: '#services' },
    { label: 'Social Media Management', href: '#services' },
  ],
  Company: [
    { label: 'About Us', href: '#contact' },
    { label: 'Case Studies', href: '#services' },
    { label: 'Blog', href: '#contact' },
    { label: 'Careers', href: 'mailto:careers@growx.in' },
    { label: 'Press Kit', href: 'mailto:press@growx.in' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#contact' },
    { label: 'Terms of Service', href: '#contact' },
    { label: 'Cookie Policy', href: '#contact' },
    { label: 'GDPR', href: '#contact' },
  ],
}

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/growx' },
  { name: 'Twitter', href: 'https://twitter.com/growx' },
  { name: 'Instagram', href: 'https://www.instagram.com/growx' },
]

function handleFooterLink(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (href.startsWith('#')) {
    e.preventDefault()
    scrollToSelector(href)
  }
}

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [
            contentRef.current,
            logoRef.current,
            ...(gridRef.current?.querySelectorAll('.footer-col') ?? []),
          ],
          { opacity: 1, y: 0, yPercent: 0 }
        )
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          toggleActions: 'play none none reverse',
        },
      })

      tl.fromTo(
        contentRef.current,
        { yPercent: -30, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.5, ease: 'power4.out' }
      )

      const gridItems = gridRef.current?.querySelectorAll('.footer-col')
      if (gridItems) {
        gsap.fromTo(
          gridItems,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }

      gsap.fromTo(
        logoRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: logoRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-void"
    >
      <div className="w-full border-t border-white/5 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-mutedtext text-xs tracking-[0.3em] uppercase mb-3 font-light">
              Start Your Journey
            </p>
            <h3 className="font-serif-display text-3xl md:text-5xl text-white leading-tight">
              Ready to
              <span className="italic text-white/60"> accelerate?</span>
            </h3>
          </div>
          <a
            href="mailto:hello@growx.in"
            className="group relative overflow-hidden rounded-full bg-white text-black px-8 py-4 text-sm font-medium transition-all duration-700 flex-shrink-0"
            style={{ transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)' }}
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-500">
              Book a Free Consultation
            </span>
            <span
              className="absolute inset-0 bg-[#111] rounded-full scale-0 group-hover:scale-150 transition-transform duration-700 origin-center"
              style={{ transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)' }}
            />
          </a>
        </div>
      </div>

      <div
        ref={contentRef}
        className="w-full border-t border-white/5 py-16 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div
            ref={gridRef}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16"
          >
            <div className="footer-col col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
              <a
                href="#"
                className="font-serif-display text-2xl text-white mb-4 block"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                GrowX
              </a>
              <p className="text-white/40 text-sm font-light leading-relaxed mb-6 max-w-[240px]">
                India's premier business growth consultancy. From idea to IPO,
                we are with you at every step.
              </p>
              <div className="flex items-center gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/30 hover:text-white/70 text-xs transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-col">
                <p className="text-white/30 text-xs tracking-[0.2em] uppercase mb-4 font-medium">
                  {category}
                </p>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleFooterLink(e, link.href)}
                        className="text-white/50 hover:text-white text-sm font-light transition-colors duration-300"
                        {...(link.href.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
            <p className="text-white/20 text-xs font-light">
              &copy; {new Date().getFullYear()} GrowX Consulting Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-white/20 text-xs font-light">
              Built with precision in India
            </p>
          </div>
        </div>
      </div>

      <div ref={logoRef} className="w-full overflow-hidden pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div
            className="font-serif-display text-[clamp(4rem,18vw,16rem)] text-white/[0.03] leading-none tracking-tighter text-center select-none transition-all duration-700 hover:text-white/[0.06] hover:scale-[1.01]"
            style={{ transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)' }}
          >
            GROWX
          </div>
        </div>
      </div>
    </footer>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { assetUrl } from '@/lib/asset-url'
import { scrollToSelector } from '@/lib/scroll-to'

gsap.registerPlugin(ScrollTrigger)

interface ServiceCard {
  title: string
  subtitle: string
  description: string
  image: string
  tags: string[]
}

const services: ServiceCard[] = [
  {
    title: 'Digital Transformation',
    subtitle: 'Technology Architecture',
    description:
      'End-to-end digital overhaul — from cloud infrastructure to automation workflows. We rebuild your operational backbone for scale.',
    image: assetUrl('images/card-transform.jpg'),
    tags: ['Cloud', 'Automation', 'DevOps'],
  },
  {
    title: 'Market Intelligence',
    subtitle: 'Data-Driven Strategy',
    description:
      'Deep competitive analysis, customer segmentation, and predictive modeling. Know your market before it knows itself.',
    image: assetUrl('images/card-analysis.jpg'),
    tags: ['Analytics', 'Research', 'Forecasting'],
  },
  {
    title: 'Brand Strategy',
    subtitle: 'Identity & Positioning',
    description:
      'Complete brand architecture — visual identity, messaging framework, market positioning, and launch strategy.',
    image: assetUrl('images/card-strategy.jpg'),
    tags: ['Branding', 'Positioning', 'Launch'],
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const watermarkRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set([headerRef.current, ...cardsRef.current], {
          opacity: 1,
          y: 0,
          rotateY: 0,
          scale: 1,
        })
        return
      }

      gsap.fromTo(
        headerRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      gsap.to(watermarkRef.current, {
        y: -200,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      cardsRef.current.forEach((card, i) => {
        if (!card) return

        gsap.fromTo(
          card,
          {
            y: 120,
            opacity: 0,
            rotateY: i % 2 === 0 ? -8 : 8,
            scale: 0.92,
          },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            scale: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-32 px-6 md:px-12 overflow-hidden"
    >
      <div
        ref={watermarkRef}
        className="absolute top-20 left-0 font-serif-display text-[20vw] text-white/[0.02] leading-none pointer-events-none select-none whitespace-nowrap"
        style={{ transform: 'translateY(100px)' }}
      >
        CONSULT
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={headerRef} className="mb-20">
          <p className="text-mutedtext text-xs tracking-[0.3em] uppercase mb-4 font-light">
            What We Do
          </p>
          <h2 className="font-serif-display text-[clamp(2.5rem,6vw,4.5rem)] text-white leading-[1.05]">
            Kinetic Consultation
            <br />
            <span className="italic text-white/60">Deck</span>
          </h2>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          style={{ perspective: '1200px' }}
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              ref={(el) => {
                cardsRef.current[index] = el
              }}
              className="group relative overflow-hidden rounded-lg bg-surface border border-white/5 hover:border-white/15 transition-all duration-700"
              style={{
                transformStyle: 'preserve-3d',
                transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)',
              }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{
                    transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-mutedtext text-xs tracking-[0.2em] uppercase mb-2 font-light">
                    {service.subtitle}
                  </p>
                  <h3 className="font-serif-display text-2xl md:text-3xl text-white mb-3 leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-white/40 border border-white/10 rounded-full px-3 py-1 font-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-12">
          <p className="text-white/40 text-sm font-light max-w-md">
            Every service is tailored to your stage — whether you are pre-seed
            or scaling to Series C.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToSelector('#contact')
            }}
            className="group relative overflow-hidden rounded-full border border-white/20 px-8 py-3 text-sm text-white hover:border-white/40 transition-all duration-500"
          >
            <span className="relative z-10">Explore All Services</span>
            <span
              className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"
              style={{
                transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)',
              }}
            />
          </a>
        </div>
      </div>
    </section>
  )
}

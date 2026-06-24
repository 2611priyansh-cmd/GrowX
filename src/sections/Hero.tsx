import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { assetUrl } from '@/lib/asset-url'

const PARTICLE_COUNT = 12

function createParticles(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: `${(index * 17 + 11) % 100}%`,
    top: `${(index * 23 + 7) % 100}%`,
    duration: `${8 + (index % 5) * 2.4}s`,
    delay: `${(index % 6) * 0.8}s`,
  }))
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const reducedMotion = useReducedMotion()
  const particles = useMemo(() => createParticles(PARTICLE_COUNT), [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [titleRef.current, subtitleRef.current, scrollIndicatorRef.current],
          { opacity: 1, y: 0, skewY: 0 }
        )
        return
      }

      const tl = gsap.timeline({ delay: 1 })

      tl.fromTo(
        titleRef.current,
        { y: 100, opacity: 0, skewY: 4 },
        { y: 0, opacity: 1, skewY: 0, duration: 1.4, ease: 'expo.out' }
      )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'expo.out' },
          '-=0.8'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power2.out' },
          '-=0.4'
        )

      if (imageRef.current) {
        gsap.to(imageRef.current, {
          scale: 1.05,
          duration: 20,
          ease: 'none',
          repeat: -1,
          yoyo: true,
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 z-0">
        <img
          ref={imageRef}
          src={assetUrl('images/capabilities-bg.jpg')}
          alt="Abstract cityscape representing business growth and momentum"
          className="w-full h-full object-cover scale-100"
          style={{ filter: 'brightness(0.4)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-transparent to-void" />
      </div>

      {!reducedMotion && (
        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 rounded-full bg-white/20"
              style={{
                left: particle.left,
                top: particle.top,
                animation: `float ${particle.duration} ease-in-out infinite`,
                animationDelay: particle.delay,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p
          ref={subtitleRef}
          className="text-mutedtext text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-light"
        >
          Strategic Business Growth Partner
        </p>

        <h1 className="font-serif-display text-white leading-[0.95] tracking-tight">
          <span
            ref={titleRef}
            className="block text-[clamp(3rem,12vw,8rem)]"
          >
            Velocity
          </span>
          <span className="block text-[clamp(2rem,8vw,5rem)] italic text-white/80 mt-2">
            Strategic Execution
          </span>
        </h1>

        <p
          className={`mt-8 text-white/50 text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed ${
            reducedMotion ? '' : 'opacity-0 animate-[fadeInUp_1s_ease_forwards_2s]'
          }`}
        >
          From brand identity to government grants — we architect complete growth
          roadmaps for startups and enterprises across India.
        </p>
      </div>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-mutedtext text-xs tracking-[0.2em] uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent relative overflow-hidden">
          {!reducedMotion && (
            <div
              className="absolute top-0 left-0 w-full h-4 bg-white/80"
              style={{ animation: 'scrollPulse 2s ease-in-out infinite' }}
            />
          )}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          25% { transform: translateY(-30px) translateX(10px); opacity: 0.6; }
          50% { transform: translateY(-15px) translateX(-5px); opacity: 0.3; }
          75% { transform: translateY(-40px) translateX(15px); opacity: 0.5; }
        }
        @keyframes scrollPulse {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(300%); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}

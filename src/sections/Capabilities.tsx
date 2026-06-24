import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

gsap.registerPlugin(ScrollTrigger)

const metrics = [
  { label: 'Startups Scaled', value: '150+' },
  { label: 'Avg. Growth Rate', value: '340%' },
  { label: 'Grants Secured', value: '₹12Cr' },
  { label: 'Hires Connected', value: '2,400+' },
]

const capabilities = [
  'AI-Driven Market Analysis',
  'Predictive Growth Modeling',
  'Competitive Intelligence Engine',
  'Automated Reporting Suite',
]

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const metricsRef = useRef<(HTMLDivElement | null)[]>([])
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let time = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * 1.5
      canvas.height = canvas.offsetHeight * 1.5
    }
    resize()
    window.addEventListener('resize', resize)

    const blocks: {
      x: number
      y: number
      baseH: number
      phase: number
      speed: number
    }[] = []
    const cols = 7
    const rows = 5
    const blockW = 50
    const blockD = 30

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        blocks.push({
          x: c,
          y: r,
          baseH: 20 + Math.random() * 80,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 1.5,
        })
      }
    }

    const drawIsoBlock = (
      cx: number,
      cy: number,
      w: number,
      h: number,
      d: number,
      color: string
    ) => {
      const hw = w / 2
      const hd = d / 2

      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(cx, cy - h)
      ctx.lineTo(cx + hw, cy - h - hd)
      ctx.lineTo(cx, cy - h - d)
      ctx.lineTo(cx - hw, cy - h - hd)
      ctx.closePath()
      ctx.fill()

      ctx.fillStyle = adjustBrightness(color, -30)
      ctx.beginPath()
      ctx.moveTo(cx - hw, cy - h - hd)
      ctx.lineTo(cx, cy - h)
      ctx.lineTo(cx, cy)
      ctx.lineTo(cx - hw, cy - hd)
      ctx.closePath()
      ctx.fill()

      ctx.fillStyle = adjustBrightness(color, -50)
      ctx.beginPath()
      ctx.moveTo(cx, cy - h)
      ctx.lineTo(cx + hw, cy - h - hd)
      ctx.lineTo(cx + hw, cy - hd)
      ctx.lineTo(cx, cy)
      ctx.closePath()
      ctx.fill()
    }

    function adjustBrightness(hex: string, amount: number): string {
      const num = parseInt(hex.replace('#', ''), 16)
      const r = Math.max(0, Math.min(255, (num >> 16) + amount))
      const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amount))
      const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amount))
      return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
    }

    const animate = () => {
      time += 0.016
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2 + 80

      blocks.forEach((block) => {
        const isoX = centerX + (block.x - block.y) * blockW * 0.7
        const isoY = centerY + (block.x + block.y) * blockD * 0.5
        const pulse = Math.sin(time * block.speed + block.phase) * 15
        const height = block.baseH + pulse

        const intensity = 0.15 + (height / 120) * 0.25
        const r = Math.floor(30 + intensity * 60)
        const g = Math.floor(30 + intensity * 40)
        const b = Math.floor(35 + intensity * 70)
        const color = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`

        drawIsoBlock(isoX, isoY, blockW, height, blockD, color)
      })

      const glow = ctx.createRadialGradient(
        centerX,
        centerY - 60,
        0,
        centerX,
        centerY - 60,
        200
      )
      glow.addColorStop(0, 'rgba(255,255,255,0.03)')
      glow.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set([panelRef.current, ...metricsRef.current], {
          opacity: 1,
          x: 0,
          y: 0,
        })
        return
      }

      gsap.fromTo(
        panelRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      metricsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: panelRef.current,
              start: 'top 70%',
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
      id="capabilities"
      ref={sectionRef}
      className="relative w-full min-h-screen py-24 px-6 md:px-12 overflow-hidden"
    >
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-0"
          style={{ filter: 'blur(0.5px)' }}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-void via-void/80 to-transparent z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-end min-h-[70vh]">
        <div
          ref={panelRef}
          className="w-full lg:w-[480px] xl:w-[540px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg p-8 md:p-10"
        >
          <p className="text-mutedtext text-xs tracking-[0.3em] uppercase mb-4 font-light">
            Capabilities
          </p>
          <h2 className="font-serif-display text-3xl md:text-4xl text-white mb-6 leading-tight">
            Isometric Data
            <br />
            <span className="italic text-white/60">Engine</span>
          </h2>
          <p className="text-white/50 text-sm leading-relaxed mb-8">
            Our proprietary analytics engine processes market signals, competitive
            intelligence, and growth metrics in real-time — delivering actionable
            strategic insights that drive measurable outcomes.
          </p>

          <ul className="space-y-3 mb-10">
            {capabilities.map((cap) => (
              <li key={cap} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="text-white/70 text-sm font-light">{cap}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-4">
            {metrics.map((metric, i) => (
              <div
                key={metric.label}
                ref={(el) => {
                  metricsRef.current[i] = el
                }}
                className="border border-white/5 rounded p-4"
              >
                <p className="font-mono text-xl md:text-2xl text-white mb-1">
                  {metric.value}
                </p>
                <p className="text-mutedtext text-xs">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

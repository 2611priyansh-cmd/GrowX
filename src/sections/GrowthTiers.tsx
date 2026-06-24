import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { scrollToSelector } from '@/lib/scroll-to'

gsap.registerPlugin(ScrollTrigger)

const tiers = [
  {
    name: 'Growth',
    price: '₹49,000',
    period: '/month',
    description: 'For early-stage startups finding product-market fit',
    features: [
      'Brand Strategy & Identity',
      'Basic Market Analysis',
      'Quarterly Roadmap',
      'Social Media Setup',
      'Email Support',
    ],
    cta: 'Start Growing',
    highlighted: false,
    action: 'contact' as const,
  },
  {
    name: 'Elite',
    price: '₹1,49,000',
    period: '/month',
    description: 'For scaling companies ready to dominate their market',
    features: [
      'Everything in Growth',
      'Full Digital Transformation',
      'Weekly Strategy Calls',
      'Hiring & Recruitment Support',
      'Website Development',
      'Government Grant Applications',
      'Accounting & Compliance Setup',
      'Priority Slack Channel',
    ],
    cta: 'Scale Fast',
    highlighted: true,
    action: 'contact' as const,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For established companies seeking complete business overhaul',
    features: [
      'Everything in Elite',
      'Dedicated Growth Team',
      'C-Level Advisory Board',
      'Full Outsourcing Management',
      'International Expansion',
      'Investor Deck & Pitch Prep',
      '24/7 Priority Support',
      'Custom Integrations',
    ],
    cta: 'Contact Us',
    highlighted: false,
    action: 'email' as const,
  },
]

const serviceRows = [
  { service: 'Branding & Identity', growth: true, elite: true, enterprise: true },
  { service: 'Market Research', growth: 'Basic', elite: 'Deep Dive', enterprise: 'Intelligence' },
  { service: 'Growth Roadmap', growth: 'Quarterly', elite: 'Monthly', enterprise: 'Weekly' },
  { service: 'Website Development', growth: false, elite: true, enterprise: 'Custom' },
  { service: 'Content Strategy', growth: false, elite: true, enterprise: true },
  { service: 'SEO Optimization', growth: false, elite: true, enterprise: true },
  { service: 'Social Media Management', growth: 'Setup', elite: 'Full', enterprise: 'Full + Ads' },
  { service: 'Hiring Support', growth: false, elite: '10 roles', enterprise: 'Unlimited' },
  { service: 'Accounting Setup', growth: false, elite: true, enterprise: true },
  { service: 'Government Grants', growth: false, elite: '3 applications', enterprise: 'Unlimited' },
  { service: 'Legal Compliance', growth: false, elite: 'Basic', enterprise: 'Full' },
  { service: 'Outsourcing Management', growth: false, elite: 'Basic', enterprise: 'Full' },
]

function handleTierAction(action: 'contact' | 'email') {
  if (action === 'email') {
    window.location.href = 'mailto:hello@growx.in?subject=GrowX%20Enterprise%20Plan'
    return
  }
  scrollToSelector('#contact')
}

export default function GrowthTiers() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const tableRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set([headerRef.current, tableRef.current, ...cardsRef.current], {
          opacity: 1,
          y: 0,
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

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: i * 0.15,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      gsap.fromTo(
        tableRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: tableRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="consulting"
      ref={sectionRef}
      className="relative w-full py-32 px-6 md:px-12 bg-offwhite"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="mb-20">
          <p className="text-[#919191] text-xs tracking-[0.3em] uppercase mb-4 font-light">
            Pricing
          </p>
          <h2 className="font-serif-display text-[clamp(2.5rem,6vw,4.5rem)] text-[#1D1D1D] leading-[1.05]">
            Growth Tiers
          </h2>
          <p className="mt-4 text-[#919191] text-base font-light max-w-lg">
            Transparent pricing for every stage of your journey. No hidden fees,
            no surprises — just results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              ref={(el) => {
                cardsRef.current[index] = el
              }}
              className={`relative rounded-lg p-8 transition-all duration-500 ${
                tier.highlighted
                  ? 'bg-[#1D1D1D] text-white md:scale-[1.02] shadow-2xl'
                  : 'bg-white border border-[#E5E5E5] text-[#1D1D1D]'
              }`}
              style={{
                transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)',
              }}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-8 bg-white text-[#1D1D1D] text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <p
                className={`text-xs tracking-[0.2em] uppercase mb-3 font-medium ${
                  tier.highlighted ? 'text-white/50' : 'text-[#919191]'
                }`}
              >
                {tier.name}
              </p>

              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-mono text-3xl md:text-4xl font-medium">
                  {tier.price}
                </span>
                <span
                  className={`text-sm ${
                    tier.highlighted ? 'text-white/40' : 'text-[#919191]'
                  }`}
                >
                  {tier.period}
                </span>
              </div>

              <p
                className={`text-sm mb-8 ${
                  tier.highlighted ? 'text-white/50' : 'text-[#919191]'
                }`}
              >
                {tier.description}
              </p>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        tier.highlighted ? 'text-white/60' : 'text-[#919191]'
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span
                      className={`text-sm ${
                        tier.highlighted ? 'text-white/80' : 'text-[#1D1D1D]/70'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleTierAction(tier.action)}
                className={`w-full py-3 rounded-full text-sm font-medium transition-all duration-500 ${
                  tier.highlighted
                    ? 'bg-white text-[#1D1D1D] hover:bg-white/90'
                    : 'bg-[#1D1D1D] text-white hover:bg-[#333]'
                }`}
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)',
                }}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        <div ref={tableRef}>
          <h3 className="font-serif-display text-2xl md:text-3xl text-[#1D1D1D] mb-8">
            Full Service Comparison
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[#E5E5E5]">
                  <th className="text-left py-4 pr-6 text-[#919191] text-xs font-medium tracking-wide uppercase">
                    Service
                  </th>
                  <th className="text-center py-4 px-4 text-[#919191] text-xs font-medium tracking-wide uppercase w-[120px]">
                    Growth
                  </th>
                  <th className="text-center py-4 px-4 text-[#1D1D1D] text-xs font-medium tracking-wide uppercase w-[120px] bg-[#1D1D1D]/[0.03]">
                    Elite
                  </th>
                  <th className="text-center py-4 px-4 text-[#919191] text-xs font-medium tracking-wide uppercase w-[120px]">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {serviceRows.map((row, i) => (
                  <tr
                    key={row.service}
                    className={`border-b border-[#E5E5E5]/60 ${
                      i % 2 === 0 ? 'bg-white/50' : ''
                    }`}
                  >
                    <td className="py-3.5 pr-6 text-sm text-[#1D1D1D]/80 font-light">
                      {row.service}
                    </td>
                    <td className="text-center py-3.5 px-4">
                      {typeof row.growth === 'boolean' ? (
                        row.growth ? (
                          <svg
                            className="w-4 h-4 mx-auto text-[#1D1D1D]/60"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          <span className="text-[#D4D4D4]">—</span>
                        )
                      ) : (
                        <span className="text-xs text-[#919191]">{row.growth}</span>
                      )}
                    </td>
                    <td className="text-center py-3.5 px-4 bg-[#1D1D1D]/[0.03]">
                      {typeof row.elite === 'boolean' ? (
                        row.elite ? (
                          <svg
                            className="w-4 h-4 mx-auto text-[#1D1D1D]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          <span className="text-[#D4D4D4]">—</span>
                        )
                      ) : (
                        <span className="text-xs text-[#1D1D1D]/80 font-medium">
                          {row.elite}
                        </span>
                      )}
                    </td>
                    <td className="text-center py-3.5 px-4">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? (
                          <svg
                            className="w-4 h-4 mx-auto text-[#1D1D1D]/60"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        ) : (
                          <span className="text-[#D4D4D4]">—</span>
                        )
                      ) : (
                        <span className="text-xs text-[#919191]">{row.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

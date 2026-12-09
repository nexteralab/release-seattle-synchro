import type { ReactNode } from 'react'
import type { z } from 'zod'
import { motion } from 'motion/react'
import type { HALL_OF_FAME_BLOCKS } from '#/lib/page-blocks/hall-of-fame'
import { paragraphs, Rich, RichText } from './rich'

type P<T extends keyof typeof HALL_OF_FAME_BLOCKS> = z.output<(typeof HALL_OF_FAME_BLOCKS)[T]['schema']>

// Mismo markup que tenía features/athletes/hall-of-fame/HallOfFamePage.tsx.
const FALLBACK_HERO = 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=1920&q=80'
const vp = { once: true, margin: '-40px' } as const
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }

const MEDAL: Record<'G' | 'S' | 'B', { bg: string; border: string }> = {
  G: { bg: 'linear-gradient(135deg, #FDC700 0%, #D08700 100%)', border: '#D4AF37' },
  S: { bg: 'linear-gradient(135deg, #D1D5DC 0%, #6A7282 100%)', border: '#9CA3AF' },
  B: { bg: 'linear-gradient(135deg, #FF8904 0%, #F54900 100%)', border: '#CD7F32' },
}
const h2 = 'font-bold text-secondary text-[20px] leading-[26px] md:text-[48px] tracking-[-1.8px] uppercase'

function HofHero({ p }: { p: P<'hofHero'> }) {
  return (
    <section className="relative md:h-[60vh] h-[40vh] flex items-center justify-center overflow-hidden" aria-label="Hall of Fame hero">
      <img
        src={p.image.src}
        alt={p.image.alt}
        className="absolute inset-0 w-full h-full object-cover object-top"
        onError={(e) => {
          e.currentTarget.src = FALLBACK_HERO
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
    </section>
  )
}

function HofIntro({ p }: { p: P<'hofIntro'> }) {
  return (
    <section className="p-6 md:px-20 md:pt-20 md:pb-12 bg-white">
      <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="relative z-10 text-center space-y-4 md:space-y-6">
        <motion.h1 variants={fadeUp} className="font-bold text-[#0A0A67] text-[40px] md:text-[70px] tracking-[-1.8px] uppercase leading-[40px] md:leading-[72px]">
          <Rich text={p.title} />
        </motion.h1>
        <motion.p variants={fadeUp} className="font-medium text-[#737373] text-[16px] md:text-[20px] tracking-[-0.5px] leading-[26px] md:leading-[32px] max-w-2xl mx-auto">
          {p.text}
        </motion.p>
      </motion.div>
    </section>
  )
}

function HofProfile({ p }: { p: P<'hofProfile'> }) {
  return (
    <section className="px-6 md:px-20 py-16 md:pb-24 bg-white">
      <div className="max-w-screen-lg mx-auto grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 lg:gap-16 items-start">
        {/* Foto + medallas */}
        <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="space-y-8">
          <motion.img variants={fadeUp} src={p.image.src} alt={p.image.alt} className="w-full aspect-[4/5] object-cover" />
          {p.medals.length > 0 && (
            <motion.div variants={fadeUp}>
              <h3 className="font-medium text-secondary text-[16px] md:text-[18px] tracking-[1.4px] uppercase mb-5">{p.medalsTitle}</h3>
              <div className="space-y-3">
                {p.medals.map((m, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#F5F5F5] p-3 rounded-2xl">
                    <div className="size-10 rounded-full flex items-center justify-center shrink-0 font-bold text-[16px] md:text-[18px] text-white" style={{ background: MEDAL[m.type].bg }}>
                      {m.type}
                    </div>
                    <div className="min-w-0 w-full space-y-2">
                      <div className="flex items-center gap-2 justify-between">
                        <p className="font-bold text-[#171717] text-[16px] md:text-[18px] tracking-[-0.1px]">{m.label}</p>
                        <p className="font-bold text-[#737373] text-[14px] md:text-[16px] leading-[1.5]">{m.year}</p>
                      </div>
                      <div className="flex items-start flex-col">
                        <p className="text-[#171717] text-[14px] md:text-[16px] leading-[1.5]">{m.event}</p>
                        <p className="text-[#737373] text-[14px] md:text-[16px] leading-[1.5]">{m.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {p.totals.length > 0 && (
            <motion.div variants={fadeUp} className="flex items-center flex-wrap md:flex-nowrap gap-5 pt-2 border-t border-black/[0.06]">
              {p.totals.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="size-7 rounded-full flex items-center justify-center font-bold text-[11px] text-white" style={{ background: MEDAL[s.type].bg, border: `1.5px solid ${MEDAL[s.type].border}` }}>
                    {s.type}
                  </div>
                  <span className="font-bold text-[#171717] text-[16px] md:text-[18px] tracking-[-0.5px]">{s.count}</span>
                  <span className="text-[#737373] text-[14px] md:text-[16px] leading-[1.5]">{s.label}</span>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Nombre, bio y carrera */}
        <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="space-y-10">
          <motion.div variants={fadeUp}>
            {p.badge && (
              <span className="inline-block font-bold text-[10px] tracking-[2px] uppercase bg-primary text-white px-3 py-1.5 mb-4 rounded-full">{p.badge}</span>
            )}
            <h2 className="font-bold text-[#0A0A67] text-[40px] md:text-[56px] tracking-[-2px] uppercase leading-[1] mb-5">
              <Rich text={p.name} />
            </h2>
            <div className="space-y-4">
              {paragraphs(p.bio).map((t, i) => (
                <p key={i} className="text-[#737373] text-[15px] md:text-[16px] leading-[1.75]">{t}</p>
              ))}
            </div>
          </motion.div>
          {p.sections.map((s, i) => (
            <motion.div key={i} variants={fadeUp}>
              <h3 className="font-medium text-secondary text-[16px] md:text-[18px] tracking-[1.4px] border-b border-black/[0.08] pb-2 mb-4">{s.title}</h3>
              {s.text && <p className={`text-[#737373] text-[14px] md:text-[15px] leading-[1.75] ${s.items.length ? 'mb-4' : ''}`}>{s.text}</p>}
              {s.items.length > 0 && (
                <ul className="space-y-2.5">
                  {s.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-[#737373] text-[14px] leading-[1.65]">
                      <span className="text-[#0A0A67] mt-[5px] shrink-0 text-[8px]">■</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function HofTextSection({ p }: { p: P<'hofTextSection'> }) {
  return (
    <section className="px-6 md:px-20 py-16 md:pb-24 bg-white">
      <div className="max-w-screen-lg mx-auto">
        <h2 className={`${h2} mb-8`}><Rich text={p.title} /></h2>
        <div className="flex flex-col gap-4">
          <RichText text={p.text} className="text-[#171717] text-[16px] leading-[26px] [&_strong]:font-medium [&_strong]:text-secondary" />
        </div>
      </div>
    </section>
  )
}

function HofStats({ p }: { p: P<'hofStats'> }) {
  return (
    <section className="px-6 md:px-20 md:p-24 bg-[#F5F5F5]">
      <div className="max-w-screen-lg mx-auto space-y-16">
        <h2 className={`${h2} text-center`}>{p.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {p.stats.map((s, i) => (
            <div key={i} className="bg-white p-8 text-center rounded-3xl">
              <div className="font-bold text-[#171717] text-[64px] tracking-[-3.2px] mb-2">{s.value}</div>
              <p className="font-bold text-[#737373] text-[16px] tracking-[1.6px] uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HofFeature({ p }: { p: P<'hofFeature'> }) {
  return (
    <section className="p-6 md:px-20 md:pt-20 md:pb-12 bg-white">
      <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="relative z-10 text-center space-y-4 md:space-y-6 max-w-screen-lg mx-auto">
        <motion.h2 variants={fadeUp} className="font-bold text-secondary text-[20px] md:text-[48px] tracking-[-1.8px] uppercase leading-[26px] md:leading-[48px]">
          <Rich text={p.title} />
        </motion.h2>
        {p.image.src && <motion.img variants={fadeUp} src={p.image.src} alt={p.image.alt} className="w-full md:w-1/2 mx-auto object-cover" />}
        <motion.p variants={fadeUp} className="font-medium text-[#737373] text-[16px] md:text-[18px] tracking-[-0.5px] leading-[1.75] max-w-2xl mx-auto">
          {p.text}
        </motion.p>
      </motion.div>
    </section>
  )
}

export const HALL_OF_FAME_RENDER = {
  hofHero: (p: P<'hofHero'>) => <HofHero p={p} />,
  hofIntro: (p: P<'hofIntro'>) => <HofIntro p={p} />,
  hofProfile: (p: P<'hofProfile'>) => <HofProfile p={p} />,
  hofTextSection: (p: P<'hofTextSection'>) => <HofTextSection p={p} />,
  hofStats: (p: P<'hofStats'>) => <HofStats p={p} />,
  hofFeature: (p: P<'hofFeature'>) => <HofFeature p={p} />,
} satisfies Record<string, (p: never) => ReactNode>

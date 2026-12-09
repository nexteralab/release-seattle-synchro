import { Fragment, type ReactNode } from 'react'
import type { z } from 'zod'
import { motion } from 'motion/react'
import { Activity, Brain, Crosshair, ExternalLink, Eye, Heart, Shield, Star, Target, TrendingUp, Users } from 'lucide-react'
import type { ATHLETES_BLOCKS, PSYCH_ICONS } from '#/lib/page-blocks/athletes'
import { Inline, paragraphs, Rich, SiteLink } from './rich'

type P<T extends keyof typeof ATHLETES_BLOCKS> = z.output<(typeof ATHLETES_BLOCKS)[T]['schema']>

const PSYCH_ICON: Record<(typeof PSYCH_ICONS)[number], typeof Target> = {
  target: Target, eye: Eye, trending: TrendingUp, crosshair: Crosshair, activity: Activity, shield: Shield,
  users: Users, heart: Heart, star: Star, brain: Brain,
}
const ease = [0.25, 0.1, 0.25, 1] as [number, number, number, number]
const transition = { duration: 0.4, ease }
const viewport = { once: true, margin: '-40px' }
const grotesk = "'Space Grotesk', sans-serif"
const inter = "'Inter', sans-serif"
const link = 'text-[#0A0A67] underline underline-offset-2 decoration-[#0A0A67]/40 hover:decoration-[#0A0A67] transition-all'

// Mismo markup que tenían SafetyPage / HealthWellnessPage / SportPsychologyHero.
function AthletesHero({ p }: { p: P<'athletesHero'> }) {
  return (
    <section className="relative flex items-center justify-center overflow-hidden" style={{ minHeight: '50vh', background: '#0A0A67' }}>
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(255,255,255,0.8) 79px, rgba(255,255,255,0.8) 80px), repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(255,255,255,0.8) 79px, rgba(255,255,255,0.8) 80px)',
        }}
      />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0A0A67] to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease }}
        className={`relative z-10 flex flex-col items-center text-center px-12 md:px-48 py-24 ${p.quote ? 'gap-8' : 'gap-6'}`}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="font-bold text-white uppercase leading-none"
          style={{ fontFamily: grotesk, fontSize: 'clamp(42px, 6vw, 72px)', letterSpacing: '-3.6px' }}
        >
          <Rich text={p.title} />
        </motion.h1>
        <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 0.6, delay: 0.4 }} className="w-16 h-px bg-white/40" />
        {p.text && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-white/70 text-center"
            style={{ fontFamily: inter, fontSize: '16px', letterSpacing: '1.6px', textTransform: 'uppercase' }}
          >
            {p.text}
          </motion.p>
        )}
        {p.quote && (
          <motion.figure initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }} className="flex flex-col items-center gap-2">
            <blockquote className="italic text-white/80 text-center max-w-xl" style={{ fontFamily: inter, fontSize: '18px', lineHeight: '28px' }}>
              {p.quote}
            </blockquote>
            {p.quoteAuthor && (
              <figcaption className="text-white/55" style={{ fontFamily: inter, fontSize: '14px', letterSpacing: '1px' }}>
                — {p.quoteAuthor}
              </figcaption>
            )}
          </motion.figure>
        )}
      </motion.div>
    </section>
  )
}

/** Párrafos (línea en blanco) con saltos de línea (Enter), links y negrita. */
function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {paragraphs(text).map((para, i) => (
        <p key={i} className="text-[#737373] text-[15px] md:text-[16px] leading-[1.75]">
          {para.split('\n').map((line, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              <Inline text={line} linkClass={link} />
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  )
}

function AthletesTopics({ p }: { p: P<'athletesTopics'> }) {
  return (
    <section className="bg-white px-6 md:px-20 py-16 md:py-24">
      <div className="max-w-screen-lg mx-auto">
        {p.title && (
          <motion.h2
            whileInView={{ opacity: [0, 1], x: [-24, 0] }}
            viewport={viewport}
            transition={transition}
            className="font-bold text-[#0A0A67] text-[28px] md:text-[40px] tracking-[-1.4px] uppercase mb-12"
          >
            {p.title}
          </motion.h2>
        )}
        <div className="divide-y divide-black/[0.07]">
          {p.items.map((it, i) => (
            <motion.div key={i} whileInView={{ opacity: [0, 1], y: [20, 0] }} viewport={viewport} transition={transition} className="py-10 flex gap-6">
              <div className="w-1 shrink-0 bg-[#0A0A67] rounded-full mt-1" />
              <div className="flex-1">
                <h3 className="font-['Space_Grotesk',sans-serif] font-bold text-[#0A0A67] text-[18px] md:text-[22px] tracking-[-0.4px] mb-3">{it.title}</h3>
                <Paragraphs text={it.text} />
                {it.button.label && (
                  <SiteLink
                    href={it.button.href}
                    className="inline-flex items-center gap-2 mt-5 rounded-full font-bold text-[11px] tracking-[1.8px] uppercase px-5 py-2.5 bg-secondary text-white hover:text-primary transition-colors"
                  >
                    {it.button.label} {/^https?:/i.test(it.button.href) && <ExternalLink size={11} />}
                  </SiteLink>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }
const stagger = (s: number) => ({ hidden: {}, visible: { transition: { staggerChildren: s } } })
const vp = { once: true, margin: '-60px' } as const

function PsychIntro({ p }: { p: P<'psychIntro'> }) {
  return (
    <section className="py-24 px-12 md:px-48 bg-white">
      <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger(0.15)} className="max-w-screen-2xl mx-auto space-y-8">
        <motion.h2
          variants={fadeInUp}
          className="font-bold text-[#0A0A67] uppercase"
          style={{ fontFamily: grotesk, fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-2.4px', lineHeight: 1.1 }}
        >
          <Rich text={p.title} />
        </motion.h2>
        <motion.div variants={fadeInUp} className="w-10 h-1 bg-[#0A0A67]" />
        <motion.div variants={fadeInUp} className="max-w-3xl space-y-4" style={{ fontFamily: inter, fontSize: '16px', lineHeight: '26px', color: '#737373' }}>
          {paragraphs(p.text).map((t, i) => (
            <p key={i}>
              <Inline text={t} linkClass={link} />
            </p>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

const cardVariant = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }

function PsychSkills({ p }: { p: P<'psychSkills'> }) {
  return (
    <section className="py-24 px-12 md:px-48 bg-[#f5f5f5]">
      <div className="max-w-screen-2xl mx-auto space-y-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6, ease }}
          className="font-bold text-[#0A0A67] uppercase"
          style={{ fontFamily: grotesk, fontSize: 'clamp(22px, 3vw, 36px)', letterSpacing: '-1.8px' }}
        >
          {p.title}
        </motion.h2>
        <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger(0.1)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {p.items.map((skill, index) => {
            const Icon = PSYCH_ICON[skill.icon]
            return (
              <motion.article
                key={index}
                variants={cardVariant}
                whileHover={{ y: -4, boxShadow: '0 10px 25px rgba(0,0,0,0.12)' }}
                transition={{ type: 'tween', duration: 0.2 }}
                className="bg-white rounded-3xl p-8 border border-[rgba(0,0,0,0.08)] shadow-[0_1px_3px_rgba(0,0,0,0.07)] flex flex-col gap-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg" style={{ background: 'rgba(10,10,103,0.06)' }}>
                    <Icon size={20} strokeWidth={1.75} color="#0A0A67" aria-hidden="true" />
                  </div>
                  <div className="flex-1 flex items-start justify-between gap-2">
                    <h3 className="font-medium text-[#0A0A67]" style={{ fontFamily: grotesk, fontSize: '18px', lineHeight: '26px', letterSpacing: '-0.4px' }}>
                      {skill.title}
                    </h3>
                    <span className="flex-shrink-0 font-bold text-[#0A0A67]/20 leading-none mt-0.5" style={{ fontFamily: grotesk, fontSize: '24px', letterSpacing: '-1px' }} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2.5 pl-1">
                  {skill.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5" style={{ fontFamily: inter, fontSize: '14px', lineHeight: '22px', color: '#737373' }}>
                      <span className="flex-shrink-0 w-1 h-1 rounded-full bg-[#0A0A67]/40 mt-2" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export const ATHLETES_RENDER = {
  athletesHero: (p: P<'athletesHero'>) => <AthletesHero p={p} />,
  athletesTopics: (p: P<'athletesTopics'>) => <AthletesTopics p={p} />,
  psychIntro: (p: P<'psychIntro'>) => <PsychIntro p={p} />,
  psychSkills: (p: P<'psychSkills'>) => <PsychSkills p={p} />,
} satisfies Record<string, (p: never) => ReactNode>

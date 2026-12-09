import type { ReactNode } from 'react'
import type { z } from 'zod'
import { ChartNoAxesColumn, Eye, Target, CheckSquare, CircleCheck, Clock, Gift, Heart, Leaf, Mail, Phone, Shield, Smile, Star, TrendingUp, Users, Zap } from 'lucide-react'
import { motion } from 'motion/react'
import { ContactForm } from '#/features/contact-us/components/ContactForm'
import { CoachesList } from '#/features/team/coaches/CoachesList'
import { BlogPosts } from '#/features/team/blog/BlogListPage'
import { NewsPosts } from '#/features/team/news/NewsListPage'
import { SubscribeForm } from '#/features/subscriptions/components/SubscribeForm'
import { blurUpWithDelay, DEFAULT_VIEWPORT } from '#/lib/animations'
import type { TEAM_BLOCKS, TEAM_ICONS } from '#/lib/page-blocks/team'
import { paragraphs, Rich } from './rich'

type P<T extends keyof typeof TEAM_BLOCKS> = z.output<(typeof TEAM_BLOCKS)[T]['schema']>

const ICONS: Record<(typeof TEAM_ICONS)[number], typeof Heart> = {
  heart: Heart, users: Users, check: CheckSquare, trending: TrendingUp, zap: Zap, shield: Shield, smile: Smile,
  star: Star, gift: Gift, leaf: Leaf, chart: ChartNoAxesColumn, checkCircle: CircleCheck,
}
const h2 = 'font-bold text-[#0A0A67] text-[28px] md:text-[40px] tracking-[-1.2px] uppercase'
const Badge = ({ children, size = 'size-13' }: { children: ReactNode; size?: string }) => (
  <div className={`${size} rounded-full bg-secondary flex items-center justify-center shrink-0 p-2 text-white`}>{children}</div>
)

// ── About Us (mismo markup que tenía features/team/about-us) ──
function AboutHero({ p }: { p: P<'aboutHero'> }) {
  return (
    <section className="relative md:h-screen h-[35vh] flex items-center justify-center overflow-hidden" aria-label="About Us hero">
      <img src={p.image.src} alt={p.image.alt} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
    </section>
  )
}

function AboutIntro({ p }: { p: P<'aboutIntro'> }) {
  return (
    <section className="p-6 md:px-20 md:py-24 bg-white">
      <div className="max-w-screen-lg mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className={`${h2} mb-6`}><Rich text={p.title} /></h1>
          <div className="space-y-4 text-[#737373] text-[16px] leading-[26px]">
            {paragraphs(p.text).map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </div>
        {p.image.src && (
          <div className="flex justify-center md:justify-end">
            <img src={p.image.src} alt={p.image.alt} className="w-full h-full object-cover" />
          </div>
        )}
      </div>
    </section>
  )
}

function AboutMission({ p }: { p: P<'aboutMission'> }) {
  return (
    <section className="p-6 md:px-20 md:py-24 bg-[#f5f5f5]">
      <div className="max-w-screen-lg mx-auto">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <Badge size="size-8"><Target size={16} /></Badge>
          <h2 className={h2}>{p.title}</h2>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-md">
          <p className="text-secondary text-[16px] md:text-[18px] leading-[28px] max-w-4xl">{p.text}</p>
        </div>
      </div>
    </section>
  )
}

function AboutVision({ p }: { p: P<'aboutVision'> }) {
  return (
    <section className="p-6 md:px-20 md:py-24 bg-white">
      <div className="max-w-screen-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Badge size="size-8"><Eye size={16} /></Badge>
          <h2 className={h2}>{p.title}</h2>
        </div>
        <p className="text-secondary text-[16px] leading-[26px] mb-10">{p.intro}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {p.items.map((it, i) => {
            const Icon = ICONS[it.icon]
            return (
              <div key={i} className="border-4 border-secondary p-6 flex gap-4 items-start">
                <Icon size={20} strokeWidth={1.5} className="text-secondary shrink-0 mt-0.5" />
                <p className="text-secondary text-[15px] leading-[24px]">{it.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function AboutValues({ p }: { p: P<'aboutValues'> }) {
  return (
    <section className="p-6 md:px-20 md:py-24 bg-[#f5f5f5]">
      <div className="max-w-screen-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Badge><Star size={26} /></Badge>
          <h2 className={h2}>{p.title}</h2>
        </div>
        <p className="text-secondary text-[16px] leading-[26px] mb-10">{p.intro}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {p.items.map((v, i) => {
            const Icon = ICONS[v.icon]
            return (
              <div key={i} className="border-l-4 border-secondary p-5 bg-white rounded-2xl flex flex-row gap-2">
                <Icon size={18} className="text-secondary mb-1 shrink-0" />
                <div className="flex flex-col items-start gap-2">
                  <p className="font-bold text-secondary text-[11px] tracking-[1.2px] uppercase">{v.name}</p>
                  <p className="text-[#737373] text-[13px] leading-[20px]">{v.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function AboutWhatWeDo({ p }: { p: P<'aboutWhatWeDo'> }) {
  return (
    <section className="p-6 md:px-20 md:py-24 bg-white">
      <div className="max-w-screen-lg mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Badge><CheckSquare size={26} /></Badge>
          <h2 className={h2}>{p.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-12">
          <div className="space-y-5 text-[#171717] text-[16px] leading-[26px]">
            {paragraphs(p.text).map((t, i) => <p key={i}>{t}</p>)}
          </div>
          {p.image.src && (
            <div className="rounded-3xl overflow-hidden shadow-md h-64 md:h-80">
              <img src={p.image.src} alt={p.image.alt} className="w-full h-full object-cover" />
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
          {p.items.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckSquare size={18} strokeWidth={2.5} className="text-[#0A0A67] shrink-0 mt-0.5" />
              <p className="text-[#737373] text-[15px] leading-[24px]">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Coaches / Blog / News ─────────────────────────────────
function HeroPhoto({ p }: { p: P<'pageHeroPhoto'> }) {
  return (
    <section className="relative h-[60vh] overflow-hidden">
      <img src={p.image.src} alt={p.image.alt} className="absolute inset-0 w-full h-full object-cover" />
    </section>
  )
}

function CenteredTitle({ p }: { p: P<'centeredTitle'> }) {
  return (
    <section className="p-6 md:px-20 md:py-24 bg-white text-center space-y-4 md:space-y-6">
      <h1 className="font-bold text-[#0A0A67] text-[40px] md:text-[70px] tracking-[-1.8px] uppercase leading-[40px] md:leading-[72px]">
        <Rich text={p.title} />
      </h1>
      {p.text && (
        <p className="font-medium text-[#737373] text-[16px] md:text-[20px] tracking-[-0.5px] leading-[26px] md:leading-[32px] max-w-2xl mx-auto">{p.text}</p>
      )}
    </section>
  )
}

function ListHero({ p }: { p: P<'listHero'> }) {
  return (
    <section className="py-24 px-12 md:px-48 bg-gradient-to-br from-[#0A0A67] to-[#021521]">
      <div className="max-w-screen-2xl mx-auto text-center">
        <motion.h1 initial="hidden" animate="visible" variants={blurUpWithDelay(0)} className="font-bold text-white text-[64px] md:text-[72px] tracking-[-3.6px] uppercase leading-[1] mb-6">
          <Rich text={p.title} />
        </motion.h1>
        {p.text && (
          <motion.p initial="hidden" animate="visible" variants={blurUpWithDelay(0.18)} className="font-medium text-white/80 text-[20px] md:text-[24px] tracking-[-0.6px] leading-[32px] max-w-3xl mx-auto">
            {p.text}
          </motion.p>
        )}
      </div>
    </section>
  )
}

function Newsletter({ p }: { p: P<'newsletter'> }) {
  return (
    <section className="py-12 px-12 md:px-48 bg-[#202124]">
      <div className="max-w-screen-2xl mx-auto text-center">
        <motion.h2 initial="hidden" whileInView="visible" viewport={DEFAULT_VIEWPORT} variants={blurUpWithDelay(0)} className="font-bold text-white text-[40px] md:text-[48px] tracking-[-2.4px] uppercase mb-6">
          {p.title}
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={DEFAULT_VIEWPORT} variants={blurUpWithDelay(0.12)} className="text-white/70 text-[18px] md:text-[20px] leading-[32px] mb-8 max-w-2xl mx-auto">
          {p.text}
        </motion.p>
        <SubscribeForm source={p.source} />
      </div>
    </section>
  )
}

// ── Contact ───────────────────────────────────────────────
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" }

function ContactHero({ p }: { p: P<'contactHero'> }) {
  return (
    <section className="relative max-h-[580px] min-h-[380px] h-[55vh] overflow-hidden flex items-end">
      <img src={p.image.src} alt={p.image.alt} className="absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#021521]/70 via-[#021521]/20 to-transparent" />
      <div className="relative z-10 w-full px-12 md:px-48 pb-12 max-w-screen-2xl mx-auto">
        {p.eyebrow && <p className="font-bold text-white/50 text-[13px] tracking-[2px] uppercase mb-3" style={grotesk}>{p.eyebrow}</p>}
        <h1 className="font-medium text-white text-[48px] md:text-[64px] tracking-[-2.4px] uppercase leading-none" style={grotesk}>
          <Rich text={p.title} />
        </h1>
      </div>
    </section>
  )
}

/** tel: con +1 para números de 10 dígitos (EE. UU.). */
const telHref = (phone: string) => {
  const d = phone.replace(/\D/g, '')
  return `tel:+${d.length === 10 ? `1${d}` : d}`
}

function ContactCard({ icon, label, line, href }: { icon: ReactNode; label: string; line: string; href: string }) {
  return (
    <a href={href} className="flex items-start gap-4 bg-white rounded-3xl p-6 hover:shadow-md transition-shadow">
      <span className="text-secondary mt-0.5">{icon}</span>
      <div>
        <p className="font-bold text-[13px] tracking-[1.3px] uppercase text-secondary mb-1" style={grotesk}>{label}</p>
        <p className="text-secondary text-[15px]">{line}</p>
      </div>
    </a>
  )
}

function ContactMain({ p }: { p: P<'contactMain'> }) {
  return (
    <section className="p-6 md:p-12 md:py-24 bg-[#f5f5f5]">
      <div className="max-w-screen-lg mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-2 space-y-4">
          <ContactCard icon={<Mail size={18} strokeWidth={1.75} />} label="Email" line={p.email} href={`mailto:${p.email}`} />
          {p.phone && <ContactCard icon={<Phone size={18} strokeWidth={1.75} />} label="Phone" line={p.phone} href={telHref(p.phone)} />}
          {p.hours.length > 0 && (
            <div className="bg-white rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-3 text-secondary">
                <Clock size={18} strokeWidth={1.75} />
                <span className="font-bold text-[13px] tracking-[1.3px] uppercase" style={grotesk}>{p.hoursTitle}</span>
              </div>
              <div className="divide-y divide-black/[0.06]">
                {p.hours.map(({ day, hours }, i) => (
                  <div key={i} className="flex justify-between py-3">
                    <span className="text-secondary text-[14px]">{day}</span>
                    <span className={`text-[14px] font-medium ${/^closed$/i.test(hours) ? 'text-[#d4183d]' : 'text-secondary'}`}>{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="lg:col-span-3 bg-white rounded-3xl p-8 md:p-10">
          <h2 className="font-bold text-secondary text-[22px] tracking-[-1px] uppercase mb-8" style={grotesk}>{p.formTitle}</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export const TEAM_RENDER = {
  aboutHero: (p: P<'aboutHero'>) => <AboutHero p={p} />,
  aboutIntro: (p: P<'aboutIntro'>) => <AboutIntro p={p} />,
  aboutMission: (p: P<'aboutMission'>) => <AboutMission p={p} />,
  aboutVision: (p: P<'aboutVision'>) => <AboutVision p={p} />,
  aboutValues: (p: P<'aboutValues'>) => <AboutValues p={p} />,
  aboutWhatWeDo: (p: P<'aboutWhatWeDo'>) => <AboutWhatWeDo p={p} />,
  pageHeroPhoto: (p: P<'pageHeroPhoto'>) => <HeroPhoto p={p} />,
  centeredTitle: (p: P<'centeredTitle'>) => <CenteredTitle p={p} />,
  coachesList: () => <CoachesList />,
  listHero: (p: P<'listHero'>) => <ListHero p={p} />,
  blogPosts: (p: P<'blogPosts'>) => <BlogPosts {...p} />,
  newsPosts: (p: P<'newsPosts'>) => <NewsPosts {...p} />,
  newsletter: (p: P<'newsletter'>) => <Newsletter p={p} />,
  contactHero: (p: P<'contactHero'>) => <ContactHero p={p} />,
  contactMain: (p: P<'contactMain'>) => <ContactMain p={p} />,
} satisfies Record<string, (p: never) => ReactNode>

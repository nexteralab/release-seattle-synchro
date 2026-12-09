import { useState, type ReactNode } from 'react'
import type { z } from 'zod'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { CheckCircle2, CreditCard, ExternalLink, FileText, HeartHandshake, Mail, Package, ShoppingBag, Sparkles } from 'lucide-react'
import { DonateDialog } from '#/features/booster/donate/components/DonateDialog'
import { BOOSTER_CATEGORIES, boosterDocsQueryOptions } from '#/features/booster/booster.service'
import type { KNOX_BOOSTER_BLOCKS } from '#/lib/page-blocks/knoxing-booster'
import { paragraphs, Rich, RichText, SiteLink } from './rich'

type P<T extends keyof typeof KNOX_BOOSTER_BLOCKS> = z.output<(typeof KNOX_BOOSTER_BLOCKS)[T]['schema']>

// Mismo markup que tenían features/athletes/knoxing y features/booster/{fundraising,donate}.
const vp = { once: true, margin: '-60px' } as const
const ease = [0.25, 0.1, 0.25, 1] as [number, number, number, number]
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const grotesk = "'Space Grotesk', sans-serif"
const inter = "'Inter', sans-serif"
const muted = { fontFamily: inter, fontSize: '16px', lineHeight: '26px', color: '#737373' }

// ── Navy hero (Knoxing, Fundraising) ──────────────────────
function NavyHero({ p }: { p: { title: string; text: string } }) {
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
        className="relative z-10 flex flex-col items-center text-center px-12 md:px-48 py-24 gap-6"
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
      </motion.div>
    </section>
  )
}

/** Ícono en cuadro + título de sección (Knoxing, Fundraising). */
function IconTitle({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="flex items-center gap-4">
      <motion.div variants={fadeUp} className="flex items-center justify-center w-10 h-10 rounded-lg" style={{ background: 'rgba(10,10,103,0.08)' }}>
        {icon}
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className="font-bold text-[#0A0A67] uppercase"
        style={{ fontFamily: grotesk, fontSize: 'clamp(20px, 2.5vw, 32px)', letterSpacing: '-1.6px' }}
      >
        {title}
      </motion.h2>
    </motion.div>
  )
}
const iconProps = { size: 20, strokeWidth: 1.75, color: '#0A0A67', 'aria-hidden': true } as const

// ── Knoxing ───────────────────────────────────────────────
function KnoxIntro({ p }: { p: P<'knoxIntro'> }) {
  return (
    <section className="p-6 md:p-24 bg-white">
      <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="max-w-screen-lg mx-auto space-y-8">
        <motion.h2
          variants={fadeUp}
          className="font-bold text-[#0A0A67] uppercase"
          style={{ fontFamily: grotesk, fontSize: 'clamp(22px, 3.5vw, 42px)', letterSpacing: '-2.1px', lineHeight: 1.1 }}
        >
          <Rich text={p.title} />
        </motion.h2>
        <motion.div variants={fadeUp} className="w-10 h-1 bg-[#0A0A67]" />
        {paragraphs(p.text).map((t, i) => (
          <motion.p key={i} variants={fadeUp} className="max-w-3xl" style={muted}>{t}</motion.p>
        ))}
      </motion.div>
    </section>
  )
}

function KnoxSupplies({ p }: { p: P<'knoxSupplies'> }) {
  return (
    <section className="p-6 md:p-24 bg-[#f5f5f5]">
      <div className="max-w-screen-lg mx-auto space-y-10">
        <IconTitle icon={<Package {...iconProps} />} title={p.title} />
        <motion.ul initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {p.items.map((item, i) => (
            <motion.li
              key={i}
              variants={fadeUp}
              className="flex items-start gap-3 bg-white rounded-2xl px-5 py-4 border border-[rgba(0,0,0,0.07)] shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
            >
              <span className="flex-shrink-0 font-bold text-[#0A0A67]/25 leading-none mt-0.5" style={{ fontFamily: grotesk, fontSize: '18px', letterSpacing: '-0.5px' }} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{ fontFamily: inter, fontSize: '14px', lineHeight: '22px', color: '#737373' }}>{item}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function KnoxSteps({ p }: { p: P<'knoxSteps'> }) {
  return (
    <section className="p-6 md:p-24 bg-white">
      <div className="max-w-screen-lg mx-auto space-y-12">
        <IconTitle icon={<CheckCircle2 {...iconProps} />} title={p.title} />
        <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="space-y-6">
          {p.steps.map((step, si) => (
            <motion.div key={si} variants={fadeUp} className="rounded-3xl border border-[rgba(0,0,0,0.08)] overflow-hidden">
              <div className="flex items-center gap-5 px-8 py-5" style={{ background: '#0A0A67' }}>
                <span className="font-bold text-white/30 leading-none" style={{ fontFamily: grotesk, fontSize: '28px', letterSpacing: '-1px' }} aria-hidden="true">
                  {String(si + 1).padStart(2, '0')}
                </span>
                <h3 className="font-bold text-white uppercase" style={{ fontFamily: grotesk, fontSize: '16px', letterSpacing: '1.6px' }}>{step.title}</h3>
              </div>
              <ul className="divide-y divide-[rgba(0,0,0,0.05)] bg-white">
                {step.items.map((item, ii) => (
                  <li key={ii} className="flex items-start gap-4 px-8 py-4">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: 'rgba(10,10,103,0.08)' }} aria-hidden="true">
                      <span className="font-bold text-[#0A0A67]" style={{ fontSize: '10px', fontFamily: grotesk }}>{ii + 1}</span>
                    </span>
                    <p style={{ fontFamily: inter, fontSize: '15px', lineHeight: '24px', color: '#737373' }}>{item}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function KnoxResources({ p }: { p: P<'knoxResources'> }) {
  return (
    <section className="p-6 md:p-24 bg-[#f5f5f5]">
      <div className="max-w-screen-lg mx-auto space-y-10">
        <IconTitle icon={<Sparkles {...iconProps} />} title={p.title} />
        {p.text && (
          <motion.p initial="hidden" whileInView="visible" viewport={vp} variants={fadeUp} className="max-w-2xl" style={muted}>{p.text}</motion.p>
        )}
        <motion.ul initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="flex flex-col gap-3">
          {p.links.map((res, i) => (
            <motion.li key={i} variants={fadeUp}>
              <SiteLink href={res.href} className="inline-flex items-center gap-2 group text-[15px] text-[#0A0A67]">
                <ExternalLink size={14} strokeWidth={2} className="opacity-50 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                <span className="underline underline-offset-4 decoration-[#0A0A67]/30 group-hover:decoration-[#0A0A67] transition-all">{res.label}</span>
              </SiteLink>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

// ── Fundraising ───────────────────────────────────────────
function FundraisingPartners({ p }: { p: P<'fundraisingPartners'> }) {
  const label = { fontFamily: grotesk, fontSize: '12px', letterSpacing: '1.2px' }
  return (
    <section className="p-6 md:px-20 md:py-24 bg-white">
      <div className="max-w-screen-lg mx-auto space-y-12">
        <div className="space-y-6">
          <IconTitle icon={<ShoppingBag {...iconProps} />} title={p.title} />
          <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={fadeUp} className="w-10 h-1 bg-[#0A0A67]" />
          {p.text && <motion.p initial="hidden" whileInView="visible" viewport={vp} variants={fadeUp} className="max-w-3xl" style={muted}>{p.text}</motion.p>}
        </div>
        <motion.div initial="hidden" whileInView="visible" viewport={vp} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {p.partners.map((partner, i) => (
            <motion.article
              key={i}
              variants={fadeUp}
              className="group flex flex-col rounded-3xl border border-[rgba(0,0,0,0.1)] bg-white p-6 gap-6 hover:border-[#0A0A67]/40 hover:shadow-[0_10px_25px_rgba(10,10,103,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-center h-20">
                <img src={partner.logo.src} alt={partner.logo.alt || partner.name} className="max-h-full max-w-[80%] object-contain" loading="lazy" />
              </div>
              <p className="text-center" style={{ fontFamily: inter, fontSize: '14px', lineHeight: '22px', color: '#737373' }}>{partner.text}</p>
              <div className="rounded-2xl border border-[rgba(0,0,0,0.12)] px-5 py-4 flex flex-col gap-2 mt-auto">
                <span className="text-[#021521] uppercase font-bold" style={label}>{partner.boxLabel}</span>
                {partner.highlight ? (
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-[#021521]" style={{ fontFamily: grotesk, fontSize: '32px', letterSpacing: '-1.4px', lineHeight: 1 }}>{partner.highlight}</span>
                    <span style={{ fontFamily: inter, fontSize: '13px', lineHeight: '20px', color: '#737373' }}>{partner.boxText}</span>
                  </div>
                ) : (
                  <span style={{ fontFamily: inter, fontSize: '14px', lineHeight: '22px', color: '#737373' }}>{partner.boxText}</span>
                )}
              </div>
              <SiteLink
                href={partner.button.href}
                className="inline-flex items-center justify-center rounded-full bg-[#0A0A67] text-white py-4 hover:bg-[#0A0A67]/90 transition-colors font-bold text-[13px] tracking-[2.6px] uppercase font-['Space_Grotesk',sans-serif]"
              >
                {partner.button.label}
              </SiteLink>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── Donate ────────────────────────────────────────────────
function DonateHero({ p }: { p: P<'donateHero'> }) {
  return (
    <section className="relative md:h-[60vh] h-[40vh] overflow-hidden">
      <img src={p.image.src} alt={p.image.alt} className="absolute inset-0 w-full h-full object-cover object-top" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />
    </section>
  )
}

// About + Ways eran una sola sección (space-y-16): pb/pt reducidos para que, juntas, se vean igual.
function DonateAbout({ p }: { p: P<'donateAbout'> }) {
  return (
    <section className="p-6 md:px-20 md:pt-24 md:pb-8 bg-white">
      <div className="max-w-screen-lg mx-auto space-y-6">
        <h2 className="font-bold text-primary text-[36px] md:text-[48px] tracking-[-2.4px] uppercase"><Rich text={p.title} /></h2>
        {paragraphs(p.text).map((t, i) => (
          <p key={i} className="text-[#171717] text-[16px] md:text-[18px] leading-[26px] max-w-4xl">{t}</p>
        ))}
      </div>
    </section>
  )
}

function DonateWays({ p }: { p: P<'donateWays'> }) {
  const [open, setOpen] = useState(false)
  const card = 'bg-secondary text-white rounded-3xl p-8 md:p-10 flex flex-col items-center text-center gap-4'
  return (
    <section className="p-6 md:px-20 md:pt-8 md:pb-24 bg-white">
      <div className="max-w-screen-lg mx-auto space-y-8">
        <h2 className="font-bold text-primary text-[28px] md:text-[40px] tracking-[-1.2px] uppercase text-center">{p.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
          <div className={card}>
            <Mail className="size-10 text-white" strokeWidth={1.5} aria-hidden="true" />
            <p className="font-bold text-white text-[16px] md:text-[18px] leading-[26px] mt-2">{p.mailTitle}</p>
            <address className="not-italic text-white/80 text-[14px] md:text-[15px] leading-[22px]"><Rich text={p.address} /></address>
          </div>
          <div className={card}>
            <CreditCard className="size-10 text-white" strokeWidth={1.5} aria-hidden="true" />
            <p className="font-bold text-white text-[16px] md:text-[18px] leading-[26px] mt-2">{p.onlineTitle}</p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-block bg-white text-primary rounded-full px-8 py-3 font-bold text-[14px] tracking-[1.4px] uppercase hover:bg-white/90 transition-colors mt-2"
            >
              {p.button}
            </button>
          </div>
        </div>
      </div>
      {/* key: si cambian los montos en el editor, el diálogo arranca con el preseleccionado nuevo. */}
      <DonateDialog key={p.paypal.preselected} open={open} onClose={() => setOpen(false)} paypal={p.paypal} />
    </section>
  )
}

const linkCls = 'flex items-center gap-3 px-4 py-3 rounded-xl border border-black/10 text-[#0A0A67] font-medium hover:bg-[#f5f5f5] transition-colors'

function DonateDocs({ p }: { p: P<'donateDocs'> }) {
  const { data: documents = {} } = useQuery(boosterDocsQueryOptions)
  const groups = BOOSTER_CATEGORIES.filter(({ key }) => documents[key]?.length)
  return (
    <section className="p-6 md:px-20 md:py-24 bg-[#f5f5f5]">
      <div className="max-w-screen-lg mx-auto space-y-8">
        <h2 className="font-bold text-[#0A0A67] text-[28px] md:text-[40px] tracking-[-1.2px] uppercase text-center">{p.title}</h2>
        <div className="bg-white rounded-3xl shadow-md p-6 md:p-12 space-y-10">
          {p.text && <div className="space-y-4"><RichText text={p.text} className="text-[#171717] text-[16px] md:text-[18px] leading-[28px]" linkClass="text-secondary underline" /></div>}
          {groups.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center rounded-xl border border-dashed border-black/10">
              <FileText className="size-8 text-[#a1a1a1]" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-[#737373] text-[16px] leading-[26px]">{p.emptyText}</p>
            </div>
          ) : (
            groups.map(({ key, label }) => (
              <div key={key} className="space-y-4">
                <h3 className="font-bold text-[#0A0A67] text-[18px] md:text-[20px] uppercase tracking-[-0.4px]">{label}</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {documents[key]!.map((doc) => (
                    <li key={doc.url}>
                      <a href={doc.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                        <FileText className="size-5 shrink-0" aria-hidden="true" />
                        {doc.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
          {p.link.label && (
            <SiteLink href={p.link.href} className={linkCls}>
              <HeartHandshake className="size-5 shrink-0" aria-hidden="true" />
              {p.link.label}
            </SiteLink>
          )}
        </div>
      </div>
    </section>
  )
}

export const KNOX_BOOSTER_RENDER = {
  knoxHero: (p: P<'knoxHero'>) => <NavyHero p={p} />,
  knoxIntro: (p: P<'knoxIntro'>) => <KnoxIntro p={p} />,
  knoxSupplies: (p: P<'knoxSupplies'>) => <KnoxSupplies p={p} />,
  knoxSteps: (p: P<'knoxSteps'>) => <KnoxSteps p={p} />,
  knoxResources: (p: P<'knoxResources'>) => <KnoxResources p={p} />,
  fundraisingHero: (p: P<'fundraisingHero'>) => <NavyHero p={p} />,
  fundraisingPartners: (p: P<'fundraisingPartners'>) => <FundraisingPartners p={p} />,
  donateHero: (p: P<'donateHero'>) => <DonateHero p={p} />,
  donateAbout: (p: P<'donateAbout'>) => <DonateAbout p={p} />,
  donateWays: (p: P<'donateWays'>) => <DonateWays p={p} />,
  donateDocs: (p: P<'donateDocs'>) => <DonateDocs p={p} />,
} satisfies Record<string, (p: never) => ReactNode>

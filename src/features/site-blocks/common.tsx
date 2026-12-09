import { motion } from 'motion/react'
import { ArrowRight, Check, ChevronRight, ExternalLink } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CtaBanner } from '#/components/CtaBanner'
import { Reviews } from '#/components/Reviews'
import { cn } from '#/lib/utils'
import type { BlockProps } from '#/lib/page-blocks'
import { Inline, paragraphs, Rich, RichText, SiteLink, videoEmbed } from './rich'

// Componentes comunes del constructor, con las mismas clases que las secciones del sitio.

const ease = [0.25, 0.1, 0.25, 1] as [number, number, number, number]
const fadeUp = { initial: { opacity: 0, y: 60 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-100px' }, transition: { duration: 0.8, ease } }

type Bg = 'white' | 'gray' | 'navy'
const BG: Record<Bg, string> = { white: 'bg-white', gray: 'bg-[#f5f5f5]', navy: 'bg-secondary' }

/** Sección estándar: fondo, padding del sitio y entrada con fade-in-up. */
export function Section({ bg, label, children, className }: { bg: Bg; label: string; children: ReactNode; className?: string }) {
  return (
    <section aria-label={label} className={cn('p-6 md:px-20 md:py-24', BG[bg])}>
      <motion.div {...fadeUp} className={cn('mx-auto max-w-screen-lg', className)}>
        {children}
      </motion.div>
    </section>
  )
}

export function H2({ text, dark, className }: { text: string; dark?: boolean; className?: string }) {
  return (
    <h2 className={cn('text-[50px] font-bold uppercase leading-[1] tracking-[-3.6px] md:text-[72px]', dark ? 'text-white' : 'text-secondary', className)}>
      <Rich text={text} />
    </h2>
  )
}

export function Pill({ text }: { text: string }) {
  if (!text) return null
  return (
    <div className="mb-6 inline-block rounded-full bg-[#63ac23] px-3 py-1">
      <span className="text-[14px] font-bold uppercase tracking-[1.4px] text-white">{text}</span>
    </div>
  )
}

/** Botones del sitio: sólido (navy) y contorno; en fondo navy se invierten. */
export function Btn({ link, outline, dark }: { link: { label: string; href: string }; outline?: boolean; dark?: boolean }) {
  if (!link.label || !link.href) return null
  return (
    <SiteLink
      href={link.href}
      className={cn(
        'inline-block rounded-full border px-10 py-4 text-[14px] font-bold uppercase tracking-[1.4px] transition-colors',
        dark
          ? outline ? 'border-white text-white hover:border-primary hover:text-primary' : 'border-white bg-white text-secondary hover:border-primary hover:text-primary'
          : outline ? 'border-secondary bg-white text-secondary hover:border-primary hover:text-primary' : 'border-secondary bg-secondary text-primary hover:text-white',
      )}
    >
      {link.label}
    </SiteLink>
  )
}

/** Título a la izquierda + link "see all" a la derecha (como en el home). */
function HeadRow({ title, link, dark }: { title: string; link: { label: string; href: string }; dark?: boolean }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-4">
      <H2 text={title} dark={dark} />
      {link.label && link.href && (
        <SiteLink href={link.href} className={cn('inline-flex shrink-0 items-center gap-2 pb-2 text-[14px] font-bold uppercase tracking-[1.4px] hover:underline', dark ? 'text-white' : 'text-secondary')}>
          {link.label} <ArrowRight size={14} />
        </SiteLink>
      )}
    </div>
  )
}

const bodyText = (dark: boolean) => cn('text-[20px] leading-[32px]', dark ? 'text-white/80' : 'text-[#171717]')
const linkText = (dark: boolean) => cn('underline underline-offset-2', dark ? 'text-white' : 'text-secondary')

export function TextImage({ p }: { p: BlockProps<'textImage'> }) {
  const dark = p.background === 'navy'
  return (
    <Section bg={p.background} label={p.title}>
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div className={cn(p.imageSide === 'left' && 'lg:order-2')}>
          <Pill text={p.eyebrow} />
          <H2 text={p.title} dark={dark} className="mb-6" />
          <div className="mb-8 max-w-lg space-y-4">
            <RichText text={p.text} className={bodyText(dark)} linkClass={linkText(dark)} />
          </div>
          <div className="flex flex-wrap gap-4">
            <Btn link={p.primary} dark={dark} />
            <Btn link={p.secondary} dark={dark} outline />
          </div>
        </div>
        {p.image.src && (
          <figure className="m-0">
            <img src={p.image.src} alt={p.image.alt} loading="lazy" className={cn('h-auto w-full', p.frame && 'border-[20px] border-[#f5f5f5]')} />
          </figure>
        )}
      </div>
    </Section>
  )
}

export function CardGrid({ p }: { p: BlockProps<'cardGrid'> }) {
  const dark = p.background === 'navy'
  const n = p.cards.length
  return (
    <Section bg={p.background} label={p.title.replace(/[*\n]/g, ' ')}>
      <HeadRow title={p.title} link={p.seeAll} dark={dark} />
      {p.intro && <p className={cn('-mt-6 mb-12 max-w-2xl', bodyText(dark))}><Inline text={p.intro} linkClass={linkText(dark)} /></p>}
      <div className={cn('grid grid-cols-1 gap-8', n === 2 || n === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
        {p.cards.map((c, i) => (
          <article key={i} className="overflow-hidden rounded-3xl bg-white">
            <figure className="relative m-0 overflow-hidden">
              <img src={c.image.src} alt={c.image.alt} loading="lazy" className="h-120 w-full object-cover md:h-60" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
            </figure>
            <div className="p-6 md:p-8">
              <h3 className="mb-4 text-[20px] font-bold uppercase tracking-[-1px] text-secondary">{c.title}</h3>
              <p className="mb-6 max-w-lg text-[14px] font-medium leading-[26px] text-[#737373]">{c.text}</p>
              {c.link.label && c.link.href && (
                <SiteLink href={c.link.href} className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[1.2px] text-secondary transition-all hover:gap-3">
                  {c.link.label} <ArrowRight size={12} />
                </SiteLink>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function CtaBannerBlock({ p }: { p: BlockProps<'ctaBanner'> }) {
  return (
    <CtaBanner
      heading={p.title}
      description={p.text}
      linkToRegister={p.primary.label && p.primary.href ? p.primary.href : undefined}
      linkLabelRegister={p.primary.label}
      linkRegisterVariant="primary"
      linkToContact={p.secondary.label ? p.secondary.href : undefined}
      linkLabelContact={p.secondary.label}
      linkVariantContact="secondary"
      image={p.image}
      alt=""
    />
  )
}

export function TextBlock({ p }: { p: BlockProps<'textBlock'> }) {
  const dark = p.background === 'navy'
  const center = p.align === 'center'
  return (
    <Section bg={p.background} label={p.title} className={cn(center && 'text-center')}>
      <Pill text={p.eyebrow} />
      <H2 text={p.title} dark={dark} className="mb-8" />
      <div className={cn('max-w-3xl space-y-5', center && 'mx-auto')}>
        <RichText text={p.text} className={bodyText(dark)} linkClass={linkText(dark)} />
      </div>
      {p.button.label && <div className="mt-8"><Btn link={p.button} dark={dark} /></div>}
    </Section>
  )
}

export function Checklist({ p }: { p: BlockProps<'checklist'> }) {
  const dark = p.background === 'navy'
  return (
    <Section bg={p.background} label={p.title}>
      <Pill text={p.eyebrow} />
      <H2 text={p.title} dark={dark} className="mb-6" />
      {p.intro && <p className={cn('mb-10 max-w-2xl', bodyText(dark))}><Inline text={p.intro} linkClass={linkText(dark)} /></p>}
      <ul className={cn('grid list-none gap-4 p-0', p.columns === '2' && 'md:grid-cols-2')}>
        {p.items.map((it, i) => (
          <li key={i} className={cn('flex gap-4 rounded-2xl p-5', dark ? 'bg-white/10' : 'bg-white')}>
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-white"><Check size={16} strokeWidth={3} /></span>
            <div>
              <p className={cn('text-[18px] font-bold', dark ? 'text-white' : 'text-secondary')}>{it.title}</p>
              {it.text && <p className={cn('mt-1 text-[16px] leading-[26px]', dark ? 'text-white/70' : 'text-[#737373]')}><Inline text={it.text} linkClass={linkText(dark)} /></p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Steps({ p }: { p: BlockProps<'steps'> }) {
  const dark = p.background === 'navy'
  return (
    <Section bg={p.background} label={p.title.replace(/[*\n]/g, ' ')}>
      <H2 text={p.title} dark={dark} className="mb-12" />
      <ol className={cn('grid list-none gap-8 p-0', p.items.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
        {p.items.map((s, i) => (
          <li key={i} className={cn('rounded-3xl p-8', dark ? 'bg-white/10' : p.background === 'gray' ? 'bg-white' : 'bg-[#f5f5f5]')}>
            <span className="text-[56px] font-bold leading-none tracking-[-2.4px] text-primary">{String(i + 1).padStart(2, '0')}</span>
            <h3 className={cn('mt-6 mb-3 text-[20px] font-bold uppercase tracking-[-1px]', dark ? 'text-white' : 'text-secondary')}>{s.title}</h3>
            <p className={cn('text-[16px] leading-[26px]', dark ? 'text-white/70' : 'text-[#737373]')}><Inline text={s.text} linkClass={linkText(dark)} /></p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function StatsBand({ p }: { p: BlockProps<'statsBand'> }) {
  const n = p.stats.length
  return (
    <Section bg="navy" label={p.title || 'Numbers'}>
      {p.title && <H2 text={p.title} dark className="mb-12 text-center" />}
      <dl className={cn('grid grid-cols-2 gap-10 text-center', n >= 4 ? 'md:grid-cols-4' : n === 3 ? 'md:grid-cols-3' : '')}>
        {p.stats.map((s, i) => (
          <div key={i} className="flex flex-col-reverse">
            <dt className="mt-3 text-[14px] font-bold uppercase tracking-[1.4px] text-primary">{s.label}</dt>
            <dd className="text-[56px] font-bold leading-none tracking-[-2.4px] text-white md:text-[72px]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Faq({ p }: { p: BlockProps<'faq'> }) {
  const dark = p.background === 'navy'
  return (
    <Section bg={p.background} label="FAQ">
      <H2 text={p.title} dark={dark} className="mb-12" />
      <div className={cn('divide-y border-y', dark ? 'divide-white/20 border-white/20' : 'divide-black/10 border-black/10')}>
        {p.items.map((f, i) => (
          <details key={i} className="group py-6">
            <summary className={cn('flex cursor-pointer list-none items-center justify-between gap-6 text-[20px] font-bold', dark ? 'text-white' : 'text-secondary')}>
              {f.q}
              <span aria-hidden className="text-[28px] leading-none text-primary transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="mt-4 max-w-3xl space-y-3">
              <RichText text={f.a} className={cn('text-[17px] leading-[29px]', dark ? 'text-white/80' : 'text-[#737373]')} linkClass={linkText(dark)} />
            </div>
          </details>
        ))}
      </div>
    </Section>
  )
}

export function Gallery({ p }: { p: BlockProps<'gallery'> }) {
  return (
    <Section bg={p.background} label={p.title || 'Gallery'}>
      {p.title && <H2 text={p.title} dark={p.background === 'navy'} className="mb-12" />}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {p.images.map((img, i) => (
          <img key={i} src={img.src} alt={img.alt} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
        ))}
      </div>
    </Section>
  )
}

export function Video({ p }: { p: BlockProps<'video'> }) {
  const src = videoEmbed(p.url)
  if (!src) return null
  const dark = p.background === 'navy'
  return (
    <Section bg={p.background} label={p.title || 'Video'}>
      {p.title && <H2 text={p.title} dark={dark} className="mb-12" />}
      <div className="aspect-video w-full overflow-hidden rounded-3xl bg-black">
        <iframe src={src} title={p.title || p.caption || 'Video'} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="h-full w-full" />
      </div>
      {p.caption && <p className={cn('mt-4 text-center text-[14px]', dark ? 'text-white/70' : 'text-[#a1a1a1]')}>{p.caption}</p>}
    </Section>
  )
}

export function Testimonial({ p }: { p: BlockProps<'testimonial'> }) {
  const dark = p.background === 'navy'
  return (
    <Section bg={p.background} label="Testimonial">
      <figure className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <div className="text-[19px] tracking-[2px] text-[#6FBE44]">★★★★★</div>
        <blockquote className={cn('text-[26px] font-bold leading-[38px] tracking-[-0.8px] md:text-[34px] md:leading-[46px]', dark ? 'text-white' : 'text-secondary')}>
          “{p.quote}”
        </blockquote>
        <figcaption className="flex items-center gap-4">
          {p.photo.src && <img src={p.photo.src} alt={p.photo.alt || p.name} loading="lazy" className="size-14 rounded-full object-cover" />}
          <div className="text-left">
            <p className={cn('text-[16px] font-bold', dark ? 'text-white' : 'text-secondary')}>{p.name}</p>
            {p.role && <p className={cn('text-[14px]', dark ? 'text-white/70' : 'text-[#737373]')}>{p.role}</p>}
          </div>
        </figcaption>
      </figure>
    </Section>
  )
}

export function ReviewsBlock({ p }: { p: BlockProps<'reviews'> }) {
  return (
    <Reviews
      bg={p.background === 'white' ? 'white' : 'light'}
      eyebrow={p.eyebrow}
      title={p.title}
      reviews={p.items.map((r) => ({ name: r.name, paras: paragraphs(r.text), photos: r.photos.filter((ph) => ph.src) }))}
    />
  )
}

export function LogoGrid({ p }: { p: BlockProps<'logoGrid'> }) {
  const dark = p.background === 'navy'
  return (
    <Section bg={p.background} label={p.title.replace(/[*\n]/g, ' ')}>
      <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <H2 text={p.title} dark={dark} className="leading-normal" />
        <Btn link={p.button} dark={dark} />
      </div>
      <LogosScroll logos={p.logos} fade={BG_FADE[p.background]} />
    </Section>
  )
}

const BG_FADE: Record<Bg, string> = { white: 'from-white via-white/60', gray: 'from-[#f5f5f5] via-[#f5f5f5]/60', navy: 'from-secondary via-secondary/60' }

/** Logos: scroll horizontal en móvil (con pista de swipe), grilla de 3 en escritorio. */
function LogosScroll({ logos, fade }: { logos: BlockProps<'logoGrid'>['logos']; fade: string }) {
  const ref = useRef<HTMLUListElement>(null)
  const [hint, setHint] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => setHint(el.scrollLeft < 24)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="relative">
      <ul ref={ref} className="scrollbar-none flex list-none items-center gap-4 overflow-x-auto p-0 px-2 py-2 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:py-0">
        {logos.map((l, i) => {
          const img = <img src={l.image.src} alt={l.image.alt} loading="lazy" className="max-h-[100px] w-full object-contain transition-opacity duration-300 group-hover:opacity-80 md:max-h-[120px]" />
          return (
            <li key={i} className="flex w-[200px] flex-shrink-0 items-center justify-center p-4 md:w-auto">
              {l.url ? (
                <a href={l.url} target="_blank" rel="noopener" className="group relative flex items-center justify-center rounded-lg p-4 transition-all duration-300 hover:bg-[#f5f5f5]">
                  {img}
                  <span className="absolute top-2 right-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <ExternalLink size={14} className="text-[#0A0A67]" />
                  </span>
                </a>
              ) : (
                <div className="p-4">{img}</div>
              )}
            </li>
          )
        })}
      </ul>
      <div className={cn('pointer-events-none absolute inset-y-0 right-0 flex w-20 items-center justify-end bg-gradient-to-l to-transparent pr-2 transition-opacity duration-300 md:hidden', fade, hint ? 'opacity-100' : 'opacity-0')}>
        <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}>
          <ChevronRight size={20} className="text-[#0A0A67]" />
        </motion.div>
      </div>
    </div>
  )
}

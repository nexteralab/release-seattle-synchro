import { motion } from 'motion/react'
import type { EliteClinicHeroProps } from '#/lib/page-blocks/programs/elite-clinic'
import { SiteLink } from '#/features/site-blocks/rich'
import { ELITE_CLINIC_HERO_IMAGE } from '../defaults'

const t = { duration: 0.35, ease: [0.35, 0.85, 0.25, 1] as [number, number, number, number] }
const vp = { once: true }

export function EliteClinicHero(p: EliteClinicHeroProps) {
  return (
    <section className="bg-white" aria-label="Elite Clinic hero">
      <div className="p-6 pt-10 md:p-12 md:px-20 md:pt-16">
        {/* Imagen contenida como en Summer Camp y Free Try, con el texto dentro.
            min-h y no h: este hero lleva bastante más contenido (tarjeta de
            fechas incluida) y con altura fija se recortaría en pantallas bajas. */}
        <div className="relative w-full min-h-[42vh] md:min-h-[58vh] rounded-3xl overflow-hidden max-w-screen-xl mx-auto flex items-center justify-center">
          <img
            src={p.image.src || ELITE_CLINIC_HERO_IMAGE}
            alt={p.image.alt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A67]/40 via-[#0A0A67]/40 to-[#0A0A67]/50" />

          <div className="relative z-10 text-center text-white px-6 md:px-16 py-12 md:py-16 space-y-8 max-w-5xl">
        {p.eyebrow && <motion.div
          whileInView={{ opacity: [0, 1], y: [-10, 0] }}
          viewport={vp}
          transition={t}
          className="inline-block bg-[#a3e635] text-[#0A0A67] rounded-full px-4 py-1.5"
        >
          <span className="font-bold text-[12px] md:text-[14px] tracking-[2px] uppercase">
            {p.eyebrow}
          </span>
        </motion.div>}

        <header className="relative font-bold uppercase leading-none flex flex-col items-center gap-2">
          <motion.p
            whileInView={{ opacity: [0, 1], x: [-40, 0] }}
            viewport={vp}
            transition={t}
            className="text-[16px] md:text-[30px] tracking-[2px]"
          >
            {p.kicker}
          </motion.p>
          <motion.h1
            whileInView={{ opacity: [0, 1], x: [-40, 0] }}
            viewport={vp}
            transition={{ ...t, delay: 0.05 }}
            className="text-[46px] md:text-[80px] tracking-[-1px] md:tracking-[-3px] leading-none text-[#a3e635]"
          >
            {p.title}
          </motion.h1>
          <motion.p
            whileInView={{ opacity: [0, 1], x: [-40, 0] }}
            viewport={vp}
            transition={{ ...t, delay: 0.1 }}
            className="text-[14px] md:text-[20px] tracking-[1.6px] uppercase opacity-90 mt-2"
          >
            {p.subtitle}
          </motion.p>
        </header>

        <motion.div
          whileInView={{ opacity: [0, 1], y: [20, 0] }}
          viewport={vp}
          transition={{ ...t, delay: 0.15 }}
          className="inline-flex flex-col items-center gap-2 bg-[#a3e635]/15 border border-[#a3e635]/40 backdrop-blur-sm px-6 md:px-10 py-4 md:py-5 rounded-3xl"
        >
          <p className="font-bold text-white text-[18px] md:text-[24px] tracking-[-0.4px]">
            {p.dates} · {p.time}
          </p>
          <p className="text-white/80 text-[13px] md:text-[15px]">
            📍 {p.venue} · {p.city}
          </p>
          <p className="text-white/70 text-[12px] md:text-[13px] uppercase tracking-[1.4px]">
            *{p.minimumLabel}: {p.minimumLevel}*
          </p>
        </motion.div>

        {p.button.label && <motion.div
          whileInView={{ opacity: [0, 1], y: [20, 0] }}
          viewport={vp}
          transition={{ ...t, delay: 0.2 }}
        >
          <SiteLink
            href={p.button.href}
            className="inline-block bg-white text-secondary rounded-full px-10 py-4 font-bold text-[14px] tracking-[2.8px] uppercase hover:text-primary border border-secondary hover:border-primary transition-colors"
          >
            {p.button.label}
          </SiteLink>
          </motion.div>}
          </div>
        </div>
      </div>
    </section>
  )
}

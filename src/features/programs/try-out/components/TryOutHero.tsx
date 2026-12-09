import { motion } from 'motion/react'
import type { TryOutBlockProps } from '#/lib/page-blocks/programs/try-out'

const t = { duration: 0.35, ease: [0.35, 0.85, 0.25, 1] as [number, number, number, number] }
const vp = { once: true }

export function TryOutHero({ p }: { p: TryOutBlockProps<'tryOutHero'> }) {
  return (
    <section className="bg-white" aria-labelledby="tryout-hero-heading">
      {/* Imagen principal — mismo layout contenido que Free Try, Summer Camp
          y Elite Clinic: con margen, esquinas redondeadas y sin pantalla completa. */}
      <div className="p-6 pt-10 md:p-12 md:px-20 md:pt-16">
        <div className="relative w-full h-[30vh] md:h-[40vh] lg:h-[50vh] rounded-3xl overflow-hidden max-w-screen-xl mx-auto">
          <img
            src={p.image.src}
            alt={p.image.alt}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="p-6 md:p-12 md:px-20 md:py-24 bg-white">
        <div className="max-w-screen-lg mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-start">

            {/* Left: info */}
            <motion.div
              whileInView={{ opacity: [0, 1], x: [-40, 0] }}
              viewport={vp}
              transition={t}
            >
              <h1
                id="tryout-hero-heading"
                className="font-bold text-secondary text-[30px] md:text-[44px] tracking-[-2.4px] uppercase mb-3"
              >
                {p.title}
                {p.subtitle && <span className="block normal-case">{p.subtitle}</span>}
              </h1>
              <p className="text-[#737373] text-[15px] md:text-[16px] leading-[26px] mb-8">
                {p.intro}
              </p>

              <div className="space-y-6 mb-10">
                {p.details.map((d, i) => (
                  <DetailItem key={i} label={d.label} value={d.value} />
                ))}
              </div>

              <div className="bg-secondary p-4 md:p-6 rounded-3xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-white text-[20px]">🛡️</span>
                  <h2 className="font-bold text-white text-[14px] tracking-[1.4px] uppercase">
                    {p.noticeTitle}
                  </h2>
                </div>
                <p className="text-white/90 text-[15px] leading-[24px] italic">
                  {p.notice}
                </p>
              </div>
            </motion.div>

            {/* Right: location card */}
            <motion.div
              whileInView={{ opacity: [0, 1], x: [40, 0] }}
              viewport={vp}
              transition={t}
              className="bg-[#f5f5f5] rounded-3xl overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <p className="font-bold text-secondary text-[12px] tracking-[1.4px] uppercase mb-4">
                  {p.location.title}
                </p>
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-secondary text-[18px] mt-0.5">📍</span>
                  <div>
                    <p className="font-bold text-secondary text-[14px] md:text-[16px] mb-1">{p.location.name}</p>
                    <p className="text-[#737373] text-[14px] md:text-[16px] leading-[24px]">
                      {p.location.address}
                    </p>
                  </div>
                </div>
              </div>
              {p.location.image.src && (
                <img
                  src={p.location.image.src}
                  alt={p.location.image.alt}
                  className="w-full h-[250px] object-cover"
                />
              )}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h3 className="font-bold text-secondary text-[12px] md:text-[14px] tracking-[1.4px] uppercase mb-1">
        {label}
      </h3>
      <p className="text-[#737373] text-[14px] md:text-[16px]">{value}</p>
    </div>
  )
}

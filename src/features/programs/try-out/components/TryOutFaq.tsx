import { useState } from 'react'
import { motion } from 'motion/react'
import type { TryOutBlockProps } from '#/lib/page-blocks/programs/try-out'

const vp = { once: true, margin: '-40px' }

export function TryOutFaq({ p }: { p: TryOutBlockProps<'tryOutFaq'> }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="p-6 md:p-12 md:px-20 md:py-24 bg-white" aria-labelledby="tryout-faq-heading">
      <div className={`max-w-screen-lg mx-auto grid grid-cols-1 gap-10 md:gap-16 items-start ${p.image.src ? 'lg:grid-cols-[1fr_360px]' : ''}`}>
        <div>
          <motion.h2
            id="tryout-faq-heading"
            whileInView={{ opacity: [0, 1], x: [-40, 0] }}
            viewport={vp}
            transition={{ duration: 0.35, ease: [0.35, 0.85, 0.25, 1] }}
            className="font-bold text-secondary text-[30px] md:text-[44px] tracking-[-2.4px] uppercase mb-10"
          >
            {p.title}
          </motion.h2>

          <div className="border-t border-black/10">
            {p.faq.map(({ question: q, answer: a }, i) => (
              <div key={q} className="border-b border-black/10">
                <button
                  type="button"
                  onClick={() => setOpen((current) => (current === i ? null : i))}
                  aria-expanded={open === i}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-semibold text-secondary text-[16px] md:text-[17px] leading-[26px]">
                    {q}
                  </span>
                  <span className="shrink-0 text-[#6FBE44] text-[22px] leading-none">
                    {open === i ? '−' : '+'}
                  </span>
                </button>
                {open === i ? (
                  <p className="pb-7 max-w-2xl text-[#737373] text-[15px] md:text-[16px] leading-[26px]">
                    {a}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {p.image.src && (
          <div className="relative w-full h-[280px] lg:h-[420px] rounded-3xl overflow-hidden">
            <img
              src={p.image.src}
              alt={p.image.alt}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}

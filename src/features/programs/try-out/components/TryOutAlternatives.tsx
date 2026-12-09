import { motion } from 'motion/react'
import { Link } from '@tanstack/react-router'
import type { TryOutBlockProps } from '#/lib/page-blocks/programs/try-out'

const vp = { once: true, margin: '-40px' }

export function TryOutAlternatives({ p }: { p: TryOutBlockProps<'tryOutAlternatives'> }) {
  return (
    <section className="p-6 md:p-12 md:px-20 md:py-24 bg-white" aria-labelledby="tryout-alternatives-heading">
      <div className="max-w-screen-lg mx-auto">
        <motion.h2
          id="tryout-alternatives-heading"
          whileInView={{ opacity: [0, 1], x: [-40, 0] }}
          viewport={vp}
          transition={{ duration: 0.35, ease: [0.35, 0.85, 0.25, 1] }}
          className="font-bold text-secondary text-[30px] md:text-[44px] tracking-[-2.4px] uppercase"
        >
          {p.title}
        </motion.h2>
        <p className="mt-5 max-w-2xl text-[#737373] text-[15px] md:text-[17px] leading-[28px]">
          {p.intro}
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {p.cards.map((item, i) => (
            <motion.div
              key={i}
              whileInView={{ opacity: [0, 1], y: [16, 0] }}
              viewport={vp}
              transition={{ duration: 0.3, ease: [0.35, 0.85, 0.25, 1], delay: i * 0.08 }}
              className="bg-white border-t-4 border-[#6FBE44] rounded-3xl p-6 md:p-8 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-bold text-secondary text-[20px] md:text-[22px] tracking-[-0.4px]">
                {item.title}
              </h3>
              <p className="mt-4 text-[#737373] text-[15px] md:text-[16px] leading-[26px]">
                {item.body}
              </p>
              {item.link.label && (
                <Link
                  to={item.link.href}
                  {...(/^https?:/i.test(item.link.href) ? { target: '_blank', rel: 'noopener' } : {})}
                  className="inline-block mt-6 font-bold text-secondary text-[13px] tracking-[1.4px] uppercase hover:text-[#171717] transition-colors"
                >
                  {item.link.label}
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import type { FreeTryBlockProps } from '#/lib/page-blocks/programs/free-try'
import { CircleDot, Glasses, Package, Shirt, Wind, type LucideIcon } from 'lucide-react'

// Íconos que el admin puede elegir para cada tarjeta.
const ICONS: Record<FreeTryBlockProps<'freeTryRequirements'>['items'][number]['icon'], LucideIcon> = {
  shirt: Shirt,
  cap: CircleDot,
  goggles: Glasses,
  noseClip: Wind,
  towel: Package,
}

export function FreeTryRequirements({ p }: { p: FreeTryBlockProps<'freeTryRequirements'> }) {
  return (
    <section
      className="p-6 md:p-12 md:px-20 md:py-24 bg-[#f5f5f5]"
      aria-labelledby="freetry-requirements-heading"
    >
      <div className="max-w-screen-lg mx-auto space-y-4 md:space-y-6">
        <h2
          id="freetry-requirements-heading"
          className="font-bold text-secondary text-[30px] md:text-[48px] tracking-[-2.4px] uppercase"
        >
          {p.title}
        </h2>
        <p className="max-w-2xl text-[#737373] text-[16px] md:text-[18px] leading-[26px] md:leading-[30px]">
          {p.intro}
        </p>

        <div className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {p.items.map((item) => {
            const Icon = ICONS[item.icon]
            return (
            <div
              key={item.name}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.15)] hover:-translate-y-1"
            >
              <div className="size-11 rounded-full bg-primary/15 text-primary flex items-center justify-center">
                <Icon size={22} strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-bold text-secondary text-[14px] tracking-[1.4px] uppercase">
                {item.name}
              </h3>
              <p className="mt-3 text-[#737373] text-[15px] md:text-[16px] leading-[26px]">
                {item.description}
              </p>
              {item.link.label && item.link.href ? (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-2 inline-block underline text-secondary text-[13px] md:text-[14px] hover:text-primary transition-colors"
                >
                  {item.link.label}
                </a>
              ) : null}
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

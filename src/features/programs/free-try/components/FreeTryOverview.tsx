import type { FreeTryBlockProps } from '#/lib/page-blocks/programs/free-try'
import { Award, Calendar, MapPin } from 'lucide-react'

export function FreeTryOverview({ p }: { p: FreeTryBlockProps<'freeTryOverview'> }) {
  const { audience, session, location } = p
  return (
    <section id="details" className="p-6 md:p-12 md:px-20 md:py-24 bg-white" aria-labelledby="freetry-overview-heading">
      <div className="max-w-screen-lg mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* Left: marketing copy */}
          <div>
            <h2
              id="freetry-overview-heading"
              className="font-bold text-secondary text-[30px] md:text-[42px] tracking-[-2.4px] uppercase mb-6"
            >
              {p.title}
            </h2>
            <div className="space-y-5">
              {p.paragraphs.map((text, i) => (
                <p key={i} className="text-[#737373] text-[16px] md:text-[18px] leading-[28px] md:leading-[30px]">
                  {text}
                </p>
              ))}
            </div>
          </div>

          {/* Right: info cards */}
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
              <div className="flex items-center gap-2 text-secondary mb-6">
                <Award size={20} strokeWidth={2} />
                <span className="font-bold text-[14px] tracking-[1.4px] uppercase">
                  {audience.title}
                </span>
              </div>
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-4">
                  <span className="font-bold text-secondary text-[13px] tracking-[1.4px] uppercase">{audience.agesLabel}</span>
                  <span className="text-secondary text-[16px] md:text-[18px] font-semibold">{audience.ages}</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-bold text-secondary text-[13px] tracking-[1.4px] uppercase">{audience.costLabel}</span>
                  <span className="text-secondary text-[16px] md:text-[18px] font-semibold">{audience.cost}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
              <div className="flex items-center gap-2 text-secondary mb-6">
                <Calendar size={20} strokeWidth={2} />
                <span className="font-bold text-[14px] tracking-[1.4px] uppercase">{session.title}</span>
              </div>
              <span className="inline-flex items-center h-8 px-3 rounded-full bg-secondary/10 text-secondary font-bold text-[12px] tracking-[1.4px] uppercase">
                {session.badge}
              </span>
              <p className="mt-4 text-secondary text-[16px] md:text-[18px] font-semibold leading-[26px]">
                {[session.date, session.time].filter(Boolean).join(' · ')}
              </p>
            </div>

            <div className="bg-[#f5f5f5] rounded-3xl overflow-hidden">
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 text-secondary mb-4">
                  <MapPin size={18} strokeWidth={2} />
                  <span className="font-bold text-[12px] tracking-[1.4px] uppercase">{location.title}</span>
                </div>
                <p className="font-bold text-secondary text-[14px] md:text-[16px] mb-1">{location.name}</p>
                <p className="text-[#737373] text-[14px] md:text-[16px] leading-[24px] whitespace-pre-line">
                  {location.address}
                </p>
              </div>
              {location.image.src && (
                <img
                  src={location.image.src}
                  alt={location.image.alt}
                  className="w-full h-[200px] object-cover"
                />
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

import type { CampDetails, CampSession, SummerCampOverviewContent } from '../types'
import { motion } from 'motion/react'

const transition = { duration: 0.35, ease: [0.35, 0.85, 0.25, 1] as [number, number, number, number] }
const viewport = { once: true, margin: '-60px' }

// Etiquetas de la caja de detalles (editables desde el constructor de páginas).
export const OVERVIEW_LABELS = { ages: 'Ages', skill: 'Skill Level', schedule: 'Daily Schedule', locations: 'Locations', datesPrefix: 'Dates:' }

interface Props {
  overview: SummerCampOverviewContent
  details: CampDetails
  sessions: Pick<CampSession, 'name' | 'dates' | 'address'>[]
  labels?: typeof OVERVIEW_LABELS
}

export function SummerCampOverview({ overview, details, sessions, labels = OVERVIEW_LABELS }: Props) {
  return (
    <section className="p-6 md:p-12 md:px-20 md:py-24 bg-white peer-[.header-fixed]/header:mt-16" aria-labelledby="overview-heading">
      <div className="max-w-screen-lg mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.h2
              id="overview-heading"
              whileInView={{ opacity: [0, 1], x: [-40, 0] }}
              viewport={viewport}
              transition={transition}
              className="font-bold text-secondary text-[30px] md:text-[48px] tracking-[-2.4px] uppercase mb-4 md:mb-8"
            >
              {overview.heading}
            </motion.h2>
            <motion.div
              whileInView={{ opacity: [0, 1], x: [-40, 0] }}
              viewport={viewport}
              transition={{ ...transition, delay: 0.1 }}
              className="space-y-6 text-[#171717] text-[16px] md:text-[18px] leading-[29px]"
            >
              {/* Párrafos separados por una línea en blanco */}
              {overview.body.split(/\n\s*\n/).map((p, i) => (
                <p key={i} className="whitespace-pre-line">{p}</p>
              ))}
            </motion.div>
          </div>

          <div className="bg-[#f5f5f5] rounded-3xl p-6 md:p-12">
            <motion.h3
              whileInView={{ opacity: [0, 1], x: [-40, 0] }}
              viewport={viewport}
              transition={transition}
              className="font-bold text-secondary text-[24px] tracking-[-1.2px] uppercase mb-8"
            >
              {overview.detailsHeading}
            </motion.h3>
            <div className="space-y-6">
              <DetailItem label={labels.ages} value={details.ages} />
              <DetailItem label={labels.skill} value={details.skill_level} />
              <DetailItem label={labels.schedule} value={details.schedule} />

              <motion.div
                whileInView={{ opacity: [0, 1], x: [-40, 0] }}
                viewport={viewport}
                transition={{ ...transition, delay: 0.2 }}
              >
                <h4 className="font-bold text-secondary text-[14px] tracking-[1.4px] uppercase mb-2">
                  {labels.locations}
                </h4>
                <div className="space-y-4">
                  {sessions.map((s, i) => (
                    <div key={i}>
                      <p className="font-bold text-secondary mb-1 text-[16px]">
                        {s.name}
                      </p>
                      <p className="text-[#737373] text-[16px]">
                        {labels.datesPrefix} {s.dates}
                      </p>
                      <p className="text-[#737373] text-[16px] whitespace-pre-line">
                        {s.address}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h4 className="font-bold text-secondary text-[14px] tracking-[1.4px] uppercase mb-2">
        {label}
      </h4>
      <p className="text-[#737373] text-[16px]">{value}</p>
    </div>
  )
}

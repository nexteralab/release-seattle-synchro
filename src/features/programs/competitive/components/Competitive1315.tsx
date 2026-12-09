import { Fragment } from 'react'
import { COMPETITIVE_LABELS } from '../defaults'
import type { CompetitiveGroup } from '../types'

interface Props {
  group: CompetitiveGroup
  /** Títulos de las tarjetas (editables en Admin › Pages). */
  labels?: { coaches: string; workoutDays: string }
}

export function Competitive1315({ group, labels = COMPETITIVE_LABELS }: Props) {
  const coachLines = group.coaches.split('\n').filter(Boolean)

  return (
    <section id="13-15" className="p-6 md:px-20 md:py-24 bg-white scroll-mt-24" aria-labelledby="group-1315">
      <div className="max-w-screen-lg mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 gap-4">
          <h2
            id="group-1315"
            className="font-bold text-primary text-[48px] tracking-[-2.4px] uppercase"
          >
            {group.title}
          </h2>
        </div>
        {group.description && (
          <p className="text-[#171717] text-[18px] leading-[26px] max-w-4xl mb-12">
            {group.description}
          </p>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#f5f5f5] rounded-3xl p-6 md:p-8">
            <h3 className="font-bold text-secondary text-[14px] tracking-[1.4px] uppercase mb-4">
              {labels.coaches}
            </h3>
            <p className="text-[#737373] text-[16px] leading-[24px]">
              {coachLines.map((line, i) => (
                <Fragment key={i}>
                  {line}
                  {i < coachLines.length - 1 && <br />}
                </Fragment>
              ))}
            </p>
          </div>
          <div className="bg-[#f5f5f5] rounded-3xl p-6 md:p-8">
            <h3 className="font-bold text-secondary text-[14px] tracking-[1.4px] uppercase mb-4">
              {labels.workoutDays}
            </h3>
            <p className="text-[#737373] text-[16px] leading-[26px]">
              {group.workoutDays}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

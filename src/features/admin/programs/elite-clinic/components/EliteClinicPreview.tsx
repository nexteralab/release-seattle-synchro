import { EliteClinicHero } from '#/features/programs/elite-clinic/components/EliteClinicHero'
import { EliteClinicOverview } from '#/features/programs/elite-clinic/components/EliteClinicOverview'
import { EliteClinicDetails } from '#/features/programs/elite-clinic/components/EliteClinicDetails'
import { EliteClinicCoaches } from '#/features/programs/elite-clinic/components/EliteClinicCoaches'
import type { EliteClinicData } from '#/features/programs/elite-clinic/types'
import {
  eliteClinicLayout,
  type EliteClinicCoachesProps,
  type EliteClinicDetailsProps,
  type EliteClinicHeroProps,
  type EliteClinicOverviewProps,
} from '#/lib/page-blocks/programs/elite-clinic'

interface Props {
  data: EliteClinicData
}

export function EliteClinicPreview({ data }: Props) {
  // Mismas props que arma la página pública desde config['elite-clinic'].
  const [hero, overview, details, coaches] = eliteClinicLayout(data).map((b) => b.props)
  // self-start: sin esto el panel es un flex item con align-items:stretch y
  // toma la altura de la fila (la del formulario), no la suya.
  return (
    <div className="hidden lg:flex self-start max-w-xl w-full shrink-0 border-l border-border bg-white flex-col">
      <div className="px-4 pt-5 pb-2 border-b border-border flex items-center justify-between shrink-0">
        <p className="text-[10px] font-bold tracking-[1.4px] uppercase text-muted-foreground">
          Preview
        </p>
        <p className="text-[10px] font-bold tracking-[1.4px] uppercase text-[#0A0A67]">
          Elite Clinic
        </p>
      </div>

      {/* Sin overflow-y propio: el preview se mueve con el scroll principal del admin. */}
      <div className="overflow-x-hidden">
        <div className="brand-surface" style={{ zoom: '0.42' }}>
          <EliteClinicHero {...(hero as EliteClinicHeroProps)} />
          <EliteClinicOverview {...(overview as EliteClinicOverviewProps)} />
          <EliteClinicDetails {...(details as EliteClinicDetailsProps)} />
          <EliteClinicCoaches {...(coaches as EliteClinicCoachesProps)} />
        </div>
      </div>
    </div>
  )
}

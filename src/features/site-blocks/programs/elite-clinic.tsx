import type { ReactNode } from 'react'
import { EliteClinicCoaches } from '#/features/programs/elite-clinic/components/EliteClinicCoaches'
import { EliteClinicDetails } from '#/features/programs/elite-clinic/components/EliteClinicDetails'
import { EliteClinicHero } from '#/features/programs/elite-clinic/components/EliteClinicHero'
import { EliteClinicOverview } from '#/features/programs/elite-clinic/components/EliteClinicOverview'
import type {
  EliteClinicCoachesProps,
  EliteClinicDetailsProps,
  EliteClinicHeroProps,
  EliteClinicOverviewProps,
} from '#/lib/page-blocks/programs/elite-clinic'

// Los bloques de /programs/elite-clinic pintan los mismos componentes de siempre.
export const ELITE_CLINIC_RENDER = {
  eliteClinicHero: (p: EliteClinicHeroProps) => <EliteClinicHero {...p} />,
  eliteClinicOverview: (p: EliteClinicOverviewProps) => <EliteClinicOverview {...p} />,
  eliteClinicDetails: (p: EliteClinicDetailsProps) => <EliteClinicDetails {...p} />,
  eliteClinicCoaches: (p: EliteClinicCoachesProps) => <EliteClinicCoaches {...p} />,
} satisfies Record<string, (p: never) => ReactNode>

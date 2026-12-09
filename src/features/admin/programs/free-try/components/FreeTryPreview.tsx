import type { ReactNode } from 'react'
import { CtaBanner } from '#/components/CtaBanner'
import type { FreeTryData } from '#/features/programs/free-try/types'
import { FREE_TRY_RENDER } from '#/features/site-blocks/programs/free-try'
import { FREE_TRY_BLOCKS, freeTryLayout } from '#/lib/page-blocks/programs/free-try'

type FreeTryType = keyof typeof FREE_TRY_BLOCKS
const isFreeTryBlock = (t: string): t is FreeTryType => t in FREE_TRY_BLOCKS

interface Props {
  data: FreeTryData
}

export function FreeTryPreview({ data }: Props) {
  // self-start: sin esto el panel es un flex item con align-items:stretch y
  // toma la altura de la fila (la del formulario), no la suya.
  return (
    <div className="hidden lg:flex self-start max-w-xl w-full shrink-0 border-l border-border bg-white flex-col">
      <div className="px-4 pt-5 pb-2 border-b border-border flex items-center justify-between shrink-0">
        <p className="text-[10px] font-bold tracking-[1.4px] uppercase text-muted-foreground">
          Preview
        </p>
        <p className="text-[10px] font-bold tracking-[1.4px] uppercase text-[#0A0A67]">
          Free Try
        </p>
      </div>

      {/* Sin overflow-y propio: el preview crece completo y se mueve con el
          scroll principal del admin. Dos barras de scroll en la misma pantalla
          quedan feas. overflow-x sí, porque el zoom 0.42 desborda a lo ancho. */}
      <div className="overflow-x-hidden">
        <div className="brand-surface" style={{ zoom: '0.42' }}>
          {/* Las mismas secciones que la página (bloques de Admin › Pages) con los datos del formulario. */}
          {freeTryLayout(data).map((e, i) =>
            isFreeTryBlock(e.type) ? (
              <div key={i}>
                {(FREE_TRY_RENDER[e.type] as (p: unknown) => ReactNode)({ ...FREE_TRY_BLOCKS[e.type].defaults, ...e.props })}
              </div>
            ) : null,
          )}
          <CtaBanner
            heading={data.banner.heading}
            description={data.banner.description}
            linkToContact="/contact-us"
            linkLabelContact={data.banner.contactLabel}
            linkVariantContact="secondary"
            linkToRegister={data.banner.registerUrl}
            linkLabelRegister={data.banner.registerLabel}
            image={data.banner.image}
            alt={data.banner.heading}
          />
        </div>
      </div>
    </div>
  )
}

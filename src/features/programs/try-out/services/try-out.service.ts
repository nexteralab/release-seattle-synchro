import { getConfig } from '#/features/programs/config.service'
import type { TryOutData } from '../types'
import { TRY_OUT_DEFAULTS } from '../defaults'

export { TRY_OUT_DEFAULTS }

export async function getTryOutData(): Promise<TryOutData> {
  const stored = await getConfig<{ content?: TryOutData }>('try-out')
  return { ...TRY_OUT_DEFAULTS, ...stored?.content }
}

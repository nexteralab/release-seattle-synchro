import type { TryOutData } from './types'

// Sin imports de servidor: lo usan el constructor de páginas y sus tests.
export const TRY_OUT_DEFAULTS: TryOutData = {
  ages: '6 – 11 years old',
  when: 'Try out for Novice',
  location: {
    name: 'Triangle Pool',
    address: '1919 108th Ave SE, Bellevue, WA',
  },
  heroImage: '/images/programs/try-out/hero.webp',
}

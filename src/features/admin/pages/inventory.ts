// Todas las páginas públicas y dónde se edita cada una (Admin › Pages).
// sections = constructor de páginas · own = tiene su propio editor · soon = aún fijo en el código.

export type PageEditor =
  | { kind: 'sections' }
  | { kind: 'own'; to: string; what: string }
  | { kind: 'soon' }

export interface SitePage {
  name: string
  path: string
  group: 'Home' | 'Programs' | 'Team' | 'Athletes' | 'Boosters' | 'Contact'
  editor: PageEditor
}

const soon = { kind: 'soon' } as const
const own = (to: string, what: string) => ({ kind: 'own', to, what }) as const

export const SITE_PAGES: SitePage[] = [
  { group: 'Home', name: 'Home', path: '/', editor: { kind: 'sections' } },

  { group: 'Programs', name: 'Programs', path: '/programs', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Recreational', path: '/programs/recreational', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Beginner', path: '/programs/beginner', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Competitive', path: '/programs/competitive', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Elite Clinic', path: '/programs/elite-clinic', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Summer Camp', path: '/programs/summer-camp', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Summer Camp · Bellevue', path: '/programs/summer-camp/bellevue', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Summer Camp · Redmond', path: '/programs/summer-camp/redmond', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Summer Camp · Kirkland', path: '/programs/summer-camp/kirkland', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Summer Camp · Newcastle', path: '/programs/summer-camp/newcastle', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Summer Camp · Mercer Island', path: '/programs/summer-camp/mercer-island', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Summer Camp · Seattle', path: '/programs/summer-camp/seattle', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Free Try', path: '/programs/free-try', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Try Out', path: '/programs/try-out', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Private Lessons', path: '/programs/private-lessons', editor: { kind: 'sections' } },
  { group: 'Programs', name: 'Shows', path: '/programs/shows', editor: { kind: 'sections' } },

  { group: 'Team', name: 'About Us', path: '/team/about-us', editor: soon },
  { group: 'Team', name: 'Coaches', path: '/team/coaches', editor: own('/app/coaches', 'The coaches (photo, bio, specialties). Page texts: coming soon') },
  { group: 'Team', name: 'Blog', path: '/team/blog', editor: own('/app/blogs', 'The posts. Page texts: coming soon') },
  { group: 'Team', name: 'News', path: '/team/news', editor: own('/app/news', 'The news. Page texts: coming soon') },

  { group: 'Athletes', name: 'Hall of Fame', path: '/athletes/hall-of-fame', editor: soon },
  { group: 'Athletes', name: 'Safety', path: '/athletes/safety', editor: soon },
  { group: 'Athletes', name: 'Health & Wellness', path: '/athletes/health', editor: soon },
  { group: 'Athletes', name: 'Knoxing', path: '/athletes/knoxing', editor: soon },
  { group: 'Athletes', name: 'Sport Psychology', path: '/athletes/sport-psychology', editor: soon },

  { group: 'Boosters', name: 'Donate', path: '/booster/donate', editor: own('/app/booster', 'The documents (bylaws, minutes…). Page texts: coming soon') },
  { group: 'Boosters', name: 'Fundraising', path: '/booster/fundraising', editor: soon },

  { group: 'Contact', name: 'Contact Us', path: '/contact-us', editor: soon },
]

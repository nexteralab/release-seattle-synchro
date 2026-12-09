import { z } from 'zod'
import { F } from './page-blocks/fields'

// Aviso emergente del sitio público (Admin › Pop-up). Guardado en config['announcement'].
// Sin fila = ANNOUNCEMENT_DEFAULTS (el anuncio que estaba fijo en el código).

export const announcementSchema = z.object({
  enabled: F.toggle('Show the pop-up', 'Off = nobody sees it. Your texts are kept.'),
  // Contenido
  eyebrow: F.text('Small label', 'Empty = no label.'),
  badge: F.select('Label color', ['green', 'navy'], { green: 'Green', navy: 'Navy' }),
  title: F.title('Title'),
  text: F.textarea('Text'),
  image: F.optImage('Picture', 'Empty = text only, without the picture.'),
  imageSide: F.select('Picture side', ['left', 'right'], { left: 'Left', right: 'Right' }),
  button: F.optLink('Main button'),
  dismissLabel: F.text('Close button text', 'e.g. Not now. Empty = only the × closes it.'),
  // Cuándo y dónde
  pages: F.select('Show on', ['all', 'home', 'some'], { all: 'Every page', home: 'Home page only', some: 'Only the pages below' }),
  paths: F.list('Pages', F.text('Page path', 'e.g. /programs — also covers /programs/…'), { itemLabel: 'Page', max: 20, help: 'Used when "Show on" is "Only the pages below".' }),
  startsOn: F.date('Start date', 'Empty = starts now.'),
  endsOn: F.date('End date', 'Empty = no end. It stops showing after this day.'),
  delay: F.number('Delay (seconds)', 0, 60, 'How long after the page opens.'),
  frequency: F.select('How often', ['once', 'session', 'always'], {
    once: 'Once — until the visitor closes it',
    session: 'Once per visit',
    always: 'On every page load',
  }),
})

export type Announcement = z.output<typeof announcementSchema>
/** Lo guardado: el contenido + la versión (sube con "show again to everyone"). */
export type SavedAnnouncement = Announcement & { version: number }

export const ANNOUNCEMENT_DEFAULTS: SavedAnnouncement = {
  enabled: true,
  eyebrow: 'Ages 5 to 10',
  badge: 'green',
  title: 'Recreational Programs',
  text: 'Non-competitive classes built for fun, fitness, and skill development. No judges, no scores, no pressure to win — just artistic swimming.',
  image: { src: '/images/recreational_hero.webp', alt: 'Seattle Synchro Recreational Programs' },
  imageSide: 'left',
  button: { label: 'Learn More', href: '/programs/recreational' },
  dismissLabel: 'Not now',
  pages: 'all',
  paths: [],
  startsOn: '',
  endsOn: '',
  delay: 2,
  frequency: 'once',
  version: 1,
}

/** ¿Va en esta ruta, hoy? `today` = AAAA-MM-DD local del visitante. */
export function announcementApplies(a: Announcement, path: string, today: string): boolean {
  if (!a.enabled) return false
  if (a.startsOn && today < a.startsOn) return false
  if (a.endsOn && today > a.endsOn) return false
  if (a.pages === 'home') return path === '/'
  if (a.pages === 'some')
    return a.paths.some((p) => {
      const base = p.trim().replace(/\/+$/, '') || '/'
      return base === '/' ? path === '/' : path === base || path.startsWith(`${base}/`)
    })
  return true
}

/** Clave de "ya lo cerré": cambia con la versión, así "show again" lo vuelve a mostrar. */
export const dismissKey = (version: number) =>
  // v1 = la clave del anuncio fijo de antes: quien ya lo cerró no lo vuelve a ver.
  version === 1 ? 'ss-announcement-dismissed:recreational-2026-v1' : `ss-announcement-dismissed:v${version}`

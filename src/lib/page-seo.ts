import { z } from 'zod'
import { LOCATION_LIST } from '#/features/programs/summer-camp/locations/data'

// SEO de cada página (Admin › Pages › Edit SEO). SEO_SEED = lo que tenía cada ruta en su head()
// antes del editor: es lo que se muestra hasta que alguien lo cambie. Lo guardado vive en
// config['seo:<ruta>'] y withSeo() lo aplica sobre el head de la ruta.

export const SITE_URL = 'https://seattlesynchro.com'

export interface PageSeo {
  title: string
  description: string
  /** Imagen al compartir (ruta /images/… o URL). Vacía = la ruta no pone og:image. */
  image: string
  noindex?: boolean
}

export const SEO_SEED: Record<string, PageSeo> = {
  "/": {
    title: "Seattle Synchro | Premier Artistic Swimming Team",
    description: "Seattle Synchro is the Pacific Northwest's premier artistic swimming team. Competitive, recreational, beginner and summer camp programs in Washington since 2001.",
    image: "/images/header.png",
  },
  "/programs": {
    title: "Artistic Swimming Programs | Seattle Synchro",
    description: "Explore Seattle Synchro's artistic swimming programs — competitive, recreational, beginner, summer camp and shows for athletes of all ages in the Pacific Northwest.",
    image: "/images/haderprogram.png",
  },
  "/programs/recreational": {
    title: "Recreational Artistic Swimming | Seattle Synchro",
    description: "Build technique, fitness and friendships in our recreational artistic swimming program. Designed for swimmers who love the sport and want a balanced training schedule.",
    image: "/images/recreational_hero.png",
  },
  "/programs/beginner": {
    title: "Beginner Artistic Swimming | Seattle Synchro",
    description: "Start your artistic swimming journey. Our beginner program introduces fundamentals — strokes, sculls, breath control and basic figures — in a fun, supportive environment.",
    image: "/images/beginner_hero.jpg",
  },
  "/programs/competitive": {
    title: "Competitive Artistic Swimming | Seattle Synchro",
    description: "High-performance artistic swimming for athletes ready to compete at regional and national levels. Train with experienced coaches in the Pacific Northwest.",
    image: "/images/competitive_hero.jpg",
  },
  "/programs/elite-clinic": {
    title: "International Elite Clinic 2026 | Seattle Synchro",
    description: "International artistic swimming Elite Clinic July 27–30, 2026 in Bellevue, WA. Led by top-level coaches — Tammy Mcgregor, Paula Klamburg and more. Limited spots. Early-bird discounts available.",
    image: "/images/header.png",
  },
  "/programs/summer-camp": {
    title: "Summer Camp 2026 | Seattle Synchro",
    description: "Artistic swimming summer camp for kids 6–11 in Bellevue, WA. Fun, creative and skill-building sessions with experienced coaches. Limited spots — register now.",
    image: "/images/hero_summer.webp",
  },
  "/programs/free-try": {
    title: "Free Artistic Swimming Trial 2026 | Seattle Synchro",
    description: "Try artistic swimming for free in Bellevue, WA. Saturday June 7, 2026, 11:30am at Newport Hills Swim & Tennis Club. Ages 7–11. Limited spots — register now.",
    image: "/images/image_free_try.png",
  },
  "/programs/try-out": {
    title: "Try Out for Synchronized Swimming | Seattle Synchro",
    description: "Try out for Seattle Synchro's Novice Team at Triangle Pool in Bellevue, WA. Free to attend, ages 6–11. Register in advance — results the same day.",
    image: "/images/programs/try-out/hero.webp",
  },
  "/programs/private-lessons": {
    title: "Private Lessons | Seattle Synchro",
    description: "One-on-one artistic swimming coaching. Private lessons focus on specific skills, drills and new movements as a supplement to scheduled team practice.",
    image: "/images/private_lessons_hero.jpg",
  },
  "/programs/shows": {
    title: "Artistic Swimming Shows | Seattle Synchro",
    description: "Watch Seattle Synchro's artistic swimming performances and exhibitions. Choreographed routines that combine athleticism, music and storytelling for the Pacific Northwest community.",
    image: "/images/shows_hero.jpg",
  },
  "/team/about-us": {
    title: "About Us | Seattle Synchro",
    description: "Learn about Seattle Synchro — the Pacific Northwest's premier artistic swimming team. Our story, mission and the values that drive our athletes and community since 2001.",
    image: "/images/about_us_hero.webp",
  },
  "/team/coaches": {
    title: "Our Coaching Team | Seattle Synchro",
    description: "Meet the dedicated coaches behind Seattle Synchro — nationally and internationally experienced artistic swimming professionals guiding athletes to excellence in the Pacific Northwest.",
    image: "/images/team.jpg",
  },
  "/team/blog": {
    title: "Blog | Seattle Synchro",
    description: "Insights, training tips and stories from Seattle Synchro — articles for artistic swimming athletes, coaches and parents in the Pacific Northwest.",
    image: "/images/header.png",
  },
  "/team/news": {
    title: "News & Announcements | Seattle Synchro",
    description: "Latest news, results and announcements from Seattle Synchro — competition recaps, team updates and program highlights from the Pacific Northwest.",
    image: "/images/header.png",
  },
  "/athletes/hall-of-fame": {
    title: "Hall of Fame | Seattle Synchro",
    description: "Celebrating the legendary athletes, coaches and contributors who have shaped Seattle Synchro and the artistic swimming community in the Pacific Northwest.",
    image: "/images/hall_of_fame.webp",
  },
  "/athletes/safety": {
    title: "Athlete Safety | Seattle Synchro",
    description: "How Seattle Synchro keeps athletes safe — SafeSport policies, training environment standards, abuse prevention and reporting resources for swimmers, parents and coaches.",
    image: "/images/header.png",
  },
  "/athletes/health": {
    title: "Athlete Health & Wellness | Seattle Synchro",
    description: "Health, nutrition and wellness guidance for artistic swimmers — recovery, injury prevention, hydration and conditioning practices used at Seattle Synchro.",
    image: "/images/header.png",
  },
  "/athletes/knoxing": {
    title: "Knoxing — Hair Gel Guide | Seattle Synchro",
    description: "Step-by-step guide to gelling (knoxing) hair for an artistic swimming meet. Supplies, technique and tips to keep your bun rock-solid from warm-up to the final bow.",
    image: "/images/header.png",
  },
  "/athletes/sport-psychology": {
    title: "Sport Psychology | Seattle Synchro",
    description: "Mental performance for artistic swimmers. Resources, mindset training and sport psychology practices that help Seattle Synchro athletes thrive in training and competition.",
    image: "/images/header.png",
  },
  "/booster/donate": {
    title: "Donate | Seattle Synchro Booster Club",
    description: "Seattle Synchronized Swim Team Booster Club: a volunteer-led 501(c)(3) charity supporting artistic swimmers. Donate, and read our bylaws, board and meeting minutes.",
    image: "/images/hero_donate.webp",
  },
  "/booster/fundraising": {
    title: "Fundraising | Seattle Synchro Booster Club",
    description: "Help raise funds for Seattle Synchro programs and athletes. Support us through AmazonSmile, Give with Bing and SwimOutlet — every purchase makes a difference.",
    image: "/images/header.png",
  },
  "/contact-us": {
    title: "Contact Us | Seattle Synchro",
    description: "Get in touch with Seattle Synchro. Reach out about programs, registration, fundraising, or partnership opportunities — we typically reply within one business day.",
    image: "/images/contact-us.jpg",
  },
  // Summer Camp por ciudad: mismos valores que armaba la ruta con locations/data.ts.
  ...Object.fromEntries(
    LOCATION_LIST.map((l) => [`/programs/summer-camp/${l.slug}`, { title: `${l.metaTitle} | Seattle Synchro`, description: l.heroSubtitle, image: '' }]),
  ),
}

export const hasSeo = (path: string) => path in SEO_SEED

export const pageSeoInput = z.object({
  title: z.string().trim().min(1, 'Add a title').max(120),
  description: z.string().trim().min(1, 'Add a description').max(320),
  image: z.string().trim().max(500),
  noindex: z.boolean().optional(),
})

const abs = (src: string) => (/^https?:/i.test(src) ? src : `${SITE_URL}${src}`)

type Meta = Record<string, unknown>

/**
 * Aplica el SEO guardado (si hay) sobre el head de una ruta: title, description, og/twitter
 * y robots. Lo demás (canonical, JSON-LD, keywords) queda como lo arma la ruta.
 * `match` = el del head(); lo guardado llega en su context desde el beforeLoad de /_public.
 */
export function withSeo<H extends { meta?: Meta[] }>(match: { context?: unknown }, path: string, head: H): H {
  const saved = (match.context as { savedSeo?: Record<string, PageSeo> } | undefined)?.savedSeo?.[path]
  if (!saved) return head
  const set: Record<string, string | undefined> = {
    description: saved.description,
    'og:title': saved.title,
    'og:description': saved.description,
    'twitter:title': saved.title,
    'twitter:description': saved.description,
    'og:image': saved.image ? abs(saved.image) : undefined,
    'twitter:image': saved.image ? abs(saved.image) : undefined,
    robots: saved.noindex ? 'noindex, nofollow' : undefined,
  }
  const seen = new Set<string>()
  const meta: Meta[] = (head.meta ?? []).map((m) => {
    if ('title' in m) return { title: saved.title }
    const key = (m.name ?? m.property) as string | undefined
    if (!key || set[key] === undefined) return m
    seen.add(key)
    return { ...m, content: set[key] }
  })
  // Lo que la ruta no tenía (ej. imagen en las ciudades, o noindex) se agrega.
  for (const [key, content] of Object.entries(set)) {
    if (content === undefined || seen.has(key)) continue
    meta.push(key.startsWith('og:') ? { property: key, content } : { name: key, content })
  }
  if (!meta.some((m) => 'title' in m)) meta.unshift({ title: saved.title })
  return { ...head, meta }
}

import { z } from 'zod'
import { defineBlock, type LayoutDraft } from './define'
import { F } from './fields'

// /athletes/hall-of-fame como bloques. Página sin datos en config: los defaults son el texto de hoy.

const medal = () => F.select('Medal', ['G', 'S', 'B'], { G: 'Gold', S: 'Silver', B: 'Bronze' })

export const hofHero = defineBlock({
  label: 'Hall of Fame: hero photo',
  description: 'The big photo at the top of the Hall of Fame page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/hall_of_fame.webp', alt: 'Artistic swimming coach training kids poolside' } },
})

export const hofIntro = defineBlock({
  label: 'Hall of Fame: title + intro',
  description: 'The big centered title with a paragraph under it.',
  schema: z.object({ title: F.title('Title'), text: F.textarea('Text') }),
  defaults: {
    title: 'Hall of Fame',
    text: 'The Seattle Synchronized Swim Team has produced many fine athletes and coaches over those years, including athletes who have competed internationally for the United States. Thank you to all the great athletes and coaches that have been a part of this team!',
  },
})

export const hofProfile = defineBlock({
  label: 'Hall of Fame: honoree',
  description: 'Photo with medals on the left; badge, name, bio and career sections on the right. Add one per honoree.',
  schema: z.object({
    image: F.image('Photo'),
    badge: F.text('Badge', 'Years or a short label over the name. Empty = no badge.'),
    name: F.title('Name'),
    bio: F.textarea('Bio', 'Leave an empty line between paragraphs.'),
    medalsTitle: F.text('Medals title'),
    medals: F.list('Medals', z.object({ type: medal(), label: F.text('Label'), year: F.text('Year'), event: F.text('Event'), location: F.text('Place') }), { itemLabel: 'Medal', max: 20, help: 'Empty = no medals box.' }),
    totals: F.list('Medal totals', z.object({ type: medal(), count: F.text('Count'), label: F.text('Label') }), { itemLabel: 'Total', max: 3 }),
    sections: F.list('Career sections', z.object({
      title: F.text('Title'),
      text: F.textarea('Text', 'Optional.'),
      items: F.list('Bullets', F.text('Bullet'), { itemLabel: 'Bullet', max: 20 }),
    }), { itemLabel: 'Section', max: 8 }),
  }),
  defaults: {
    image: { src: 'https://pub-899945239f104dcb964d2cb3d4abac38.r2.dev/coaches/1778644513067-x3fanh9c4b.webp', alt: 'Coach Yuki Maekawa' },
    badge: '1970-2026',
    name: 'Coach Yuki',
    bio: 'Coach Yuki is a cornerstone of Seattle Synchro, with a legacy that spans continents and generations. As a world-class athlete and an extraordinary coach, her passion, skill, and dedication have shaped synchronized swimming in Seattle and beyond. We are proud to honor Coach Yuki as a distinguished member of the Seattle Synchro Hall of Fame.',
    medalsTitle: 'Championship Medals',
    medals: [
      { type: 'B', label: 'Bronze Medal', year: '1974', event: 'Pan Pacific Championships', location: 'Hilo, Hawaii' },
      { type: 'B', label: 'Bronze Medal', year: '1976', event: 'Pan Pacific Championships', location: 'Nagoya, Japan' },
      { type: 'B', label: 'Bronze Medal', year: '1977', event: 'Pan Pacific Championships', location: 'Mexico City, Mexico' },
      { type: 'S', label: 'Silver Medal', year: '2023', event: 'Christchurch, New Zealand', location: 'Team Technical' },
    ],
    totals: [
      { type: 'G', count: '2', label: 'Gold' },
      { type: 'S', count: '1', label: 'Silver' },
      { type: 'B', count: '1', label: 'Bronze' },
    ],
    sections: [
      {
        title: 'Athletic Career',
        text: 'Coach Yuki began her synchronized swimming journey in Osaka, Japan in 1970, quickly rising to national prominence.',
        items: [
          '1978 US Nationals – City of Commerce, California: Competed in Solo, Duet, and Team (as a foreign athlete)',
          '1982 Swiss Open: Assistant coach for legendary Coach Masayo Imura',
        ],
      },
      {
        title: 'Coaching Career',
        text: "Coach Yuki's coaching career is as remarkable as her time as an athlete. She has worked with athletes of all levels—from age group beginners to national team hopefuls.",
        items: [
          '1979–1982: Coach, Home Club in Osaka, Japan (Junior Olympic 13–14 & Junior Elite Levels)',
          '1983–1984: Volunteer Assistant Coach, Seattle Aqua Club',
          '1991–1996: Team Coach, Seattle Aqua Club (Led multiple teams each season)',
          '1996–2018: Team Coach, Seattle Synchronized Swim Team (Produced Age Group National Finalists and National Team Qualifiers)',
          '2018–Present: Figures & Assistant Coach, Seattle Synchro (All levels)',
          'Also coached the Seattle Cascades Masters Team weekly for over 10 years.',
        ],
      },
      {
        title: 'Recognition',
        text: 'In 2006, Coach Yuki received the USA Synchro National Merit Award as Age Group Coach of the Year, recognizing her outstanding impact on the development of young athletes.',
        items: [],
      },
    ],
  },
})

export const hofTextSection = defineBlock({
  label: 'Hall of Fame: title + text',
  description: 'A navy title and paragraphs (e.g. National Team members). Bold text with **stars** shows in navy.',
  schema: z.object({ title: F.title('Title'), text: F.rich('Text', 'Leave an empty line between paragraphs. Navy bold: **text**. Link: [text](/contact-us).') }),
  defaults: {
    title: 'USA National Team',
    text: '**Keana Hunter:** 2019 Junior National Team. Participated at the first 13-15 World Championship in and placed within the top 20 athletes in the world.\n\n**Amy Wang and Margaret Zhu:** 2019 12U National Team.\n\n**Audrey Kwon:** 2018 12U National Team.\n\nPast US National Team Members include: **Margaret Zhu, Amy Wang, Audrey Kwon, Lorraine Hack and Sydney Sprinkle, Emily Drew, Akira Baysinger, Lilly Cao and Lianne Lovitt.**',
  },
})

export const hofStats = defineBlock({
  label: 'Hall of Fame: team achievements',
  description: 'Gray section with a centered title and white boxes with a big number and a label.',
  schema: z.object({
    title: F.text('Title'),
    stats: F.list('Numbers', z.object({ value: F.text('Number', 'e.g. 24 or 15+'), label: F.text('Label') }), { itemLabel: 'Number', min: 1, max: 8 }),
  }),
  defaults: {
    title: 'Team Achievements',
    stats: [
      { value: '24', label: 'National Championships' },
      { value: '8', label: 'International Medals' },
      { value: '5', label: 'Olympic Athletes' },
      { value: '15', label: 'Years of Excellence' },
    ],
  },
})

export const hofFeature = defineBlock({
  label: 'Hall of Fame: centered photo + story',
  description: 'A centered title, a photo and a paragraph under it.',
  schema: z.object({ title: F.title('Title'), image: F.optImage('Photo'), text: F.textarea('Text') }),
  defaults: {
    title: '1984 Olympic Gold Medalists',
    image: { src: '/images/olympics.png', alt: '1984 Olympic Gold Medalists' },
    text: 'In 1984, Artistic Swimming reached a historic milestone with its official Olympic debut at the Los Angeles Games. Tracie Ruiz-Conforto and Candy Costie-Burke made history as the first Olympic gold medalists in the duet event, setting a new standard for excellence, athleticism, and artistry in the sport. Their unforgettable performance inspired generations of synchronized swimmers around the world and remains one of the most iconic moments in Artistic Swimming history.',
  },
})

export const HALL_OF_FAME_BLOCKS = { hofHero, hofIntro, hofProfile, hofTextSection, hofStats, hofFeature }

const olympicSilver = { medals: [{ type: 'S', label: 'Silver Medal', year: '2024', event: 'Olympic Games', location: 'Paris, France' }], totals: [{ type: 'S', count: '1', label: 'Silver' }] }
const noCareer = { medalsTitle: 'Championship Medals', sections: [] }

/** La página tal como está hoy. */
export const HALL_OF_FAME_LAYOUTS = {
  '/athletes/hall-of-fame': [
    { type: 'hofHero' },
    { type: 'hofIntro' },
    { type: 'hofProfile' },
    {
      type: 'hofProfile',
      props: {
        ...noCareer, ...olympicSilver,
        image: { src: '/images/health/health_1.webp', alt: 'Keana Maekawa' },
        badge: '2024',
        name: 'Keana Hunter',
        bio: 'Keana Hunter is a  standout athlete who swam with our club for 8  years. She made the USA National Team at just 12 years old. Participated at the first 13-15 World Championship in and placed within the top 20 athletes in the world. progressing through the 12U, 13-15, and Junior categories. Her dedication and talent eventually led them to move to California to join the Senior National Team, where She went on to win a silver medal at the Paris Olympic Games, marking the first USA medal in artistic swimming in over 20 years.',
      },
    },
    {
      type: 'hofProfile',
      props: {
        ...noCareer, ...olympicSilver,
        image: { src: '/images/health/health_2.webp', alt: 'Audrei Hunter' },
        badge: '2024',
        name: 'Audrey Kwon',
        bio: 'Audrey Kwon is a  standout athlete who swam with our club for 6  years. She made the USA National Team at just 12 years old, progressing through the 12U, 13-15, and Junior categories. Her dedication and talent eventually led them to move to California to join the Senior National Team, where She went on to win a silver medal at the Paris Olympic Games, marking the first USA medal in artistic swimming in over 20 years.',
      },
    },
    {
      type: 'hofProfile',
      props: {
        ...noCareer, medals: [], totals: [],
        image: { src: '/images/health/yulia.png', alt: 'Yulia Kuznetsova' },
        badge: '2024',
        name: 'Jillian Penner',
        bio: 'Seattle Synchro swimmer Jillian Penner started swimming with our club when she was nine years old. Ten years later, and after two years on the U.S. Junior National Team, two years on USA National Team 1, and competing in Switzerland, Japan, Russia and Australia, Jillian was named to the 2008 USA Olympic Team!',
      },
    },
    { type: 'hofTextSection' },
    {
      type: 'hofTextSection',
      props: {
        title: 'Brazil National Team',
        text: "In 2004/2005, Seattle Synchro hosted two swimmers from Rio de Janeiro, Brazil. Branca and Bia Feres swam for Brazil's National Team, but for one season they swam for us on our 14 and over Junior Team while also attending Roosevelt High School in Seattle. They swam the team routine and a duet, as well as a trio with Jillian Penner. They also helped coach the younger girls before returning to Rio and once again swimming for Brazil on the Brazilian National Team.",
      },
    },
    { type: 'hofStats' },
    { type: 'hofFeature' },
    {
      type: 'ctaBanner',
      props: {
        title: 'Write Your Own Success Story',
        text: 'Join the next generation of champions. Our proven coaching and training programs have developed countless medal-winning athletes.',
        primary: { label: 'Join Our Programs', href: '/programs' },
        secondary: { label: 'Start This Summer', href: '/contact-us' },
        image: '2',
      },
    },
  ],
} satisfies Record<string, LayoutDraft>

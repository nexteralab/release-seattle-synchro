import { z } from 'zod'
import { defineBlock, type LayoutDraft } from './define'
import { F } from './fields'

// /athletes/safety, /athletes/health y /athletes/sport-psychology como bloques. Defaults = el texto de hoy.

/** Íconos de las tarjetas de Sport Psychology (lucide, ver PSYCH_ICONS en site-blocks/athletes.tsx). */
export const PSYCH_ICONS = ['target', 'eye', 'trending', 'crosshair', 'activity', 'shield', 'users', 'heart', 'star', 'brain'] as const

// ── Compartidos por las tres páginas ──────────────────────
export const athletesHero = defineBlock({
  label: 'Navy title hero',
  description: 'Navy band with a big white title, a thin line and a short uppercase line or a quote under it.',
  schema: z.object({
    title: F.title('Title'),
    text: F.text('Line under the title', 'Empty = no line.'),
    quote: F.textarea('Quote', 'Empty = no quote.'),
    quoteAuthor: F.text('Quote author'),
  }),
  defaults: { title: 'Safety Guidelines', text: 'Your safety is our top priority', quote: '', quoteAuthor: '' },
})

export const athletesTopics = defineBlock({
  label: 'Topics with a side line',
  description: 'An optional title and a list of topics, each with a navy line on the left, its text and an optional button.',
  schema: z.object({
    title: F.text('Title', 'Empty = no title.'),
    items: F.list(
      'Topics',
      z.object({
        title: F.text('Title'),
        text: F.rich('Text', 'Empty line = new paragraph; Enter = new line. Link: [text](https://…). Bold: **text**.'),
        button: F.optLink('Button'),
      }),
      { itemLabel: 'Topic', min: 1, max: 12 },
    ),
  }),
  defaults: {
    title: 'Safety Protocols',
    items: [
      {
        title: 'SafeSport',
        text: 'SafeSport helps raise awareness about misconduct in sport, promote open dialogue, and provide training and resources. SafeSport was created by the USOC in 2013 but became an independent organization in 2017. The Center for SafeSport is independent from the USOC or the federations and is based in Denver, CO. Seattle Synchro falls under SafeSport jurisdiction and all Covered Individuals associated with Seattle Synchro undergo mandatory training. For more information, see the [SafeSport Code](https://uscenterforsafesport.org/response-and-resolution/safesport-code/).',
        button: { label: 'Report a Concern', href: 'https://uscenterforsafesport.org/report-a-concern/' },
      },
      {
        title: 'Concussions',
        text: 'Concussions most commonly occur in organized contact sports such as football, wrestling, and soccer but they can also occur in synchronized swimming. Because concussions can lead to serious health consequences, it is essential that synchronized swimmers, coaches, parents, and healthcare providers learn the signs and symptoms of concussion and what to do if a concussion occurs. For more information, review this [fact sheet](https://www.seattlesynchrosst.com/zzssst/UserFiles/File/Safety/synchro-concussions-selina-shah.pdf) from Selina Shah, MD, FACP, Team Physician USC Synchronized Swimming.',
        button: { label: 'Download Fact Sheet', href: 'https://www.seattlesynchrosst.com/zzssst/UserFiles/File/Safety/synchro-concussions-selina-shah.pdf' },
      },
      {
        title: 'Sudden Cardiac Arrest',
        text: 'Sudden Cardiac Arrest (SCA) is the sudden onset of an abnormal and lethal heart rhythm, causing the heart to stop beating and the individual to collapse. SCA is the leading cause of death in the US, affecting over 300,000 individuals per year.\n\nFor more information, see [this brochure](https://uwmedicine.org/services/sports-cardiology) from the UW Medicine Center for Sports Cardiology, the Washington Interscholastic Activities Association, and the Nick of Time Foundation.',
        button: { label: '', href: '' },
      },
    ],
  },
})

// ── Sport Psychology ──────────────────────────────────────
export const psychIntro = defineBlock({
  label: 'Sport Psychology: intro',
  description: 'A big navy title, a short bar and a paragraph.',
  schema: z.object({ title: F.title('Title'), text: F.rich('Text') }),
  defaults: {
    title: 'Develop Your Mental Game',
    text: 'In order to perform well athletically, swimmers must develop physical and psychological skills. From concentration and visualization to motivation and stress management. It is important that each athlete is aware of their mental game to ensure optimal performance as well as mental well-being. Many of these skills are naturally developed through the practice of the sport. However, here you will find helpful links to articles and videos.',
  },
})

export const psychSkills = defineBlock({
  label: 'Sport Psychology: skills',
  description: 'Gray section with numbered white cards: icon, title and bullet points.',
  schema: z.object({
    title: F.text('Title'),
    items: F.list(
      'Cards',
      z.object({
        icon: F.select('Icon', PSYCH_ICONS, {
          target: 'Target', eye: 'Eye', trending: 'Arrow up', crosshair: 'Crosshair', activity: 'Pulse', shield: 'Shield',
          users: 'People', heart: 'Heart', star: 'Star', brain: 'Brain',
        }),
        title: F.text('Title'),
        points: F.list('Points', F.text('Point'), { itemLabel: 'Point', max: 10 }),
      }),
      { itemLabel: 'Card', min: 1, max: 16 },
    ),
  }),
  defaults: {
    title: 'Mental Skills Resources',
    items: [
      { icon: 'target', title: 'Goal Setting', points: ['Creating effective short-term and long-term goals', 'Developing action plans to achieve objectives', 'Tracking progress and celebrating milestones', 'Adjusting goals based on growth and development'] },
      { icon: 'eye', title: 'Visualization & Mental Imagery', points: ['Techniques for mental rehearsal of routines', 'Visualization for skill development and refinement', 'Creating positive mental images', 'Using imagery for competition preparation'] },
      { icon: 'trending', title: 'Confidence Building', points: ['Developing positive self-talk strategies', 'Building self-efficacy through mastery experiences', 'Overcoming self-doubt and negative thoughts', 'Embracing challenges as growth opportunities'] },
      { icon: 'crosshair', title: 'Focus & Concentration', points: ['Attention control techniques', 'Staying present in the moment', 'Managing distractions during training and competition', 'Developing pre-performance routines'] },
      { icon: 'activity', title: 'Managing Competition Anxiety', points: ['Understanding and normalizing pre-competition nerves', 'Relaxation and breathing techniques', 'Reframing anxiety as excitement and readiness', 'Developing coping strategies for pressure situations'] },
      { icon: 'shield', title: 'Resilience & Adversity', points: ['Bouncing back from setbacks and disappointments', 'Learning from mistakes and failures', 'Maintaining motivation during challenging times', 'Building mental toughness'] },
      { icon: 'users', title: 'Team Dynamics', points: ['Communication skills for effective teamwork', 'Building trust and cohesion', 'Supporting teammates', 'Managing conflicts constructively'] },
    ],
  },
})

export const ATHLETES_BLOCKS = { athletesHero, athletesTopics, psychIntro, psychSkills }

const contactCta = (title: string, text: string, image: string) => ({
  type: 'ctaBanner',
  props: { title, text, image, primary: { label: 'Contact us', href: '/contact-us' }, secondary: { label: '', href: '' } },
})

/** Las páginas tal como están hoy. */
export const ATHLETES_LAYOUTS = {
  '/athletes/safety': [
    { type: 'athletesHero' },
    { type: 'athletesTopics' },
    contactCta('Questions About Safety?', "We're happy to discuss our safety protocols and answer any concerns.", '1'),
  ],
  '/athletes/health': [
    { type: 'athletesHero', props: { title: 'Health & Wellness', text: 'Supporting the complete well-being of our athletes' } },
    {
      type: 'athletesTopics',
      props: {
        title: '',
        items: [
          {
            title: 'Nutrition',
            text: "Being conscious of what you eat is important, especially as an athlete.  Whether its feeling sleepy, getting muscle aches and cramps or feeling constantly fatigued--if you are not getting enough nutrition rich food, in the right amounts, you will feel the effects of your diet both in and out of the water. It's important to keep your body fueled properly so that you can feel as best as possible!  Minor, positive changes, can make a big difference! A great place to start being more conscious of what you are eating is the 40/40/20 Rule. This simply means that, of ALL the food you consume over a given day--your nutritional intake should break down to roughly 40% from whole grains and carbohydrates, 40% to lean protein and 20% to healthy fats and oils.  Many vegetables are carbohydrate sources, so make sure you don't skimp on the green stuff! It is important for all athletes to understand how you are fueling your body. Part of understanding what is in the food you eat is knowing how to read a nutrition label. In this video, St.Vincent Sports Performance's Sports Dietitian Lindsay Langford, MS, RD, CSSD, walks through the parts of the nutrition label, so you can make better decisions at the grocery store.\n\nMore resources:\nView this [presentation](https://www.youtube.com/watch?v=KYxWW_Tqr78) with Amanda Field and Zara Mecklai on sports nutrition.\nA [video](https://www.youtube.com/watch?v=DY1rVhOF6JY) of nutrition advice for artistic swimming by sports dietitian Taylor Maggio.\nTeam USA nutrition [information](https://www.usopc.org/nutrition).",
            button: { label: '', href: '' },
          },
          {
            title: 'Sleep',
            text: "How many hours do you sleep at night?\nDon't forget! In addition to a healthy diet, its especially important for athletes of all ages to make sure to get [enough sleep](https://www.sleepfoundation.org/physical-activity/athletic-performance-and-sleep) every night, as well as rest and recovery time. A good night's sleep is essential to stamina and overall health.",
            button: { label: '', href: '' },
          },
          {
            title: 'Hydration',
            text: 'Drink your water!!\n\nStaying hydrated will help significantly with signs of fatigue! Don\'t forget to drink plenty of water throughout the day, and especially at practice. We lose a large amount of electrolytes and water while we are working hard in the pool, so it is important replenish your body before, during and after your workout.',
            button: { label: '', href: '' },
          },
        ],
      },
    },
    contactCta('Questions About Health?', "We're here to support your athlete's health and wellness journey.", '4'),
  ],
  '/athletes/sport-psychology': [
    { type: 'athletesHero', props: { title: 'Sport Psychology', text: '', quote: '"Wisdom is always an overmatch for strength"', quoteAuthor: 'Phil Jackson' } },
    { type: 'psychIntro' },
    { type: 'psychSkills' },
  ],
} satisfies Record<string, LayoutDraft>

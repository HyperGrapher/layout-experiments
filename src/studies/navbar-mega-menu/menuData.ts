import img01 from '#/images/image-01.webp'
import img02 from '#/images/image-02.webp'
import img03 from '#/images/image-03.webp'
import img04 from '#/images/image-04.webp'
import img05 from '#/images/image-05.webp'
import img06 from '#/images/image-06.webp'
import img07 from '#/images/image-07.webp'

export const images = { img01, img02, img03, img04, img05, img06, img07 }

export type LinkColumn = {
  kind: 'links'
  heading: string
  links: string[]
}

export type CardGrid = {
  kind: 'cards'
  heading: string
  cards: { title: string; text: string }[]
}

export type ArticleList = {
  kind: 'articles'
  heading: string
  articles: { title: string; meta: string; image: string }[]
}

export type MenuPanel = {
  intro: { title: string; text: string; cta: string }
  blocks: (LinkColumn | CardGrid | ArticleList)[]
  feature?: { image: string; label: string; title: string }
}

export type NavItem = {
  label: string
  badge?: string
  panel?: MenuPanel
}

export const navItems: NavItem[] = [
  {
    label: 'Projects',
    panel: {
      intro: {
        title: 'Buildings, built.',
        text: 'Two decades of cultural, civic and residential work across four continents. Filter by typology or by where it stands.',
        cta: 'View all projects',
      },
      blocks: [
        {
          kind: 'links',
          heading: 'Typology',
          links: ['Cultural', 'Residential', 'Workplace', 'Civic', 'Hospitality', 'Infrastructure'],
        },
        {
          kind: 'links',
          heading: 'Region',
          links: ['Europe', 'Middle East', 'Asia Pacific', 'Americas'],
        },
      ],
      feature: { image: img05, label: 'Latest project', title: 'Hemisphere Science Hall' },
    },
  },
  {
    label: 'Studio',
    badge: 'Hiring',
    panel: {
      intro: {
        title: 'A practice of forty.',
        text: 'Architects, engineers and model makers working from one long table in an old printworks.',
        cta: 'Meet the studio',
      },
      blocks: [
        {
          kind: 'links',
          heading: 'About',
          links: ['Philosophy', 'People', 'Awards'],
        },
      ],
      feature: { image: img03, label: 'Open roles', title: 'Senior Project Architect' },
    },
  },
  {
    label: 'Services',
    panel: {
      intro: {
        title: 'From sketch to site.',
        text: 'We take a project from the first conversation to the last bolt, or join at any stage in between.',
        cta: 'How we work',
      },
      blocks: [
        {
          kind: 'cards',
          heading: 'Disciplines',
          cards: [
            { title: 'Architecture', text: 'Concept through construction' },
            { title: 'Masterplanning', text: 'Districts and campuses' },
            { title: 'Interiors', text: 'Spaces, fit-out, furniture' },
            { title: 'Landscape', text: 'Public realm and gardens' },
            { title: 'Restoration', text: 'Listed and heritage sites' },
            { title: 'Research', text: 'Materials and computation' },
          ],
        },
      ],
    },
  },
  {
    label: 'Journal',
    panel: {
      intro: {
        title: 'Notes from the drawing board.',
        text: 'Essays, site diaries and the occasional long argument about concrete.',
        cta: 'Read the journal',
      },
      blocks: [
        {
          kind: 'articles',
          heading: 'Recent',
          articles: [
            { title: 'Why every curve needs a straight line', meta: 'Essay · 8 min', image: img01 },
            { title: 'Glass, light and the north façade', meta: 'Site diary · 5 min', image: img02 },
            { title: 'Ribs, rhythm and repetition', meta: 'Essay · 12 min', image: img06 },
          ],
        },
      ],
    },
  },
  { label: 'Contact' },
]

export const heroImages = [img07, img04, img05, img03, img01]

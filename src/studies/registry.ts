import cover from '#/images/image-05.webp'
import storeCover from '#/images/image-02.webp'

/** Every study shows up on the index page. Add new ones here. */
export type Study = {
  path: string
  title: string
  description: string
  tags: string[]
  cover: string
  date: string
}

export const studies: Study[] = [
  {
    path: '/navbar-mega-menu',
    title: 'Navbar & Mega Menu',
    description:
      'A flat navbar that boxes itself on hover, a mega menu that slides down and morphs between panels, rolling text and a gliding highlight. Dark and light themes.',
    tags: ['navigation', 'gsap', 'micro-interactions'],
    cover,
    date: '2026-12',
  },
  {
    path: '/cosmetics-store',
    title: 'Aube — Cosmetics Store',
    description:
      'A minimalist, editorial skincare store: home, filterable shop, product detail, about and bag pages, with a cart drawer, search sheet and quiet GSAP motion. Light theme.',
    tags: ['e-commerce', 'multi-page', 'editorial', 'gsap'],
    cover: storeCover,
    date: '2026-12',
  },
]

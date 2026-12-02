import { createFileRoute } from '@tanstack/react-router'
import { ShopPage, sortOptions } from '#/studies/cosmetics-store/pages/Shop'
import type { SortKey } from '#/studies/cosmetics-store/pages/Shop'
import { categories } from '#/studies/cosmetics-store/data'
import type { CategoryKey } from '#/studies/cosmetics-store/data'

type ShopSearch = { category?: CategoryKey; sort?: SortKey }

export const Route = createFileRoute('/cosmetics-store/shop')({
  validateSearch: (s: Record<string, unknown>): ShopSearch => ({
    category: categories.some((c) => c.key === s.category) ? (s.category as CategoryKey) : undefined,
    sort: sortOptions.some((o) => o.key === s.sort) ? (s.sort as SortKey) : undefined,
  }),
  component: Shop,
})

function Shop() {
  const { category, sort } = Route.useSearch()
  return <ShopPage category={category} sort={sort ?? 'featured'} />
}

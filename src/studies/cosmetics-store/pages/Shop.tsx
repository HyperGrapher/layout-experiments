import { useRef } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { categories, media, priceFrom, products } from '../data'
import type { CategoryKey } from '../data'
import { ProductCard } from '../components/ProductCard'
import { useReveal } from '../components/useReveal'
import ui from '../ui.module.css'
import styles from './Shop.module.css'

export type SortKey = 'featured' | 'new' | 'price-asc' | 'price-desc'

export const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'new', label: 'Newest' },
  { key: 'price-asc', label: 'Price, low to high' },
  { key: 'price-desc', label: 'Price, high to low' },
]

type Props = { category?: CategoryKey; sort: SortKey }

export function ShopPage({ category, sort }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  useReveal(root, [category, sort])

  const cat = categories.find((c) => c.key === category)
  const list = products
    .filter((p) => !category || p.category === category)
    .sort((a, b) => {
      if (sort === 'new') return b.addedAt - a.addedAt
      if (sort === 'price-asc') return priceFrom(a) - priceFrom(b)
      if (sort === 'price-desc') return priceFrom(b) - priceFrom(a)
      return a.featured - b.featured
    })

  const showTile = !category && sort === 'featured'

  return (
    <div ref={root} className={ui.container}>
      <header className={styles.head}>
        <nav className={styles.crumbs} aria-label="Breadcrumb" data-reveal>
          <Link to="/cosmetics-store" className={ui.link}>
            Home
          </Link>
          <span aria-hidden>/</span>
          {cat ? (
            <>
              <Link to="/cosmetics-store/shop" search={{}} className={ui.link}>
                Shop
              </Link>
              <span aria-hidden>/</span>
              <span aria-current="page">{cat.label}</span>
            </>
          ) : (
            <span aria-current="page">Shop</span>
          )}
        </nav>
        <div className={styles.titleRow}>
          <h1 className={`${ui.h1} ${styles.title}`} data-reveal key={cat?.key ?? 'all'}>
            {cat ? cat.label : <>Everything, <em>all twelve.</em></>}
          </h1>
          <p className={`${ui.lead} ${styles.blurb}`} data-reveal data-delay={0.08}>
            {cat
              ? cat.blurb
              : 'A deliberately short range. Every formula earns its place, and nothing is here to fill a shelf.'}
          </p>
        </div>
      </header>

      <div className={styles.toolbar} data-reveal>
        <ul className={styles.filters} aria-label="Categories">
          <li>
            <Link to="/cosmetics-store/shop" search={sort === 'featured' ? {} : { sort }} className={styles.filter} data-on={!category}>
              All <sup>{products.length}</sup>
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.key}>
              <Link
                to="/cosmetics-store/shop"
                search={sort === 'featured' ? { category: c.key } : { category: c.key, sort }}
                className={styles.filter}
                data-on={category === c.key}
              >
                {c.label} <sup>{products.filter((p) => p.category === c.key).length}</sup>
              </Link>
            </li>
          ))}
        </ul>
        <label className={styles.sort}>
          <span className={styles.sortLabel}>Sort</span>
          <select
            value={sort}
            onChange={(e) => {
              const next = e.target.value as SortKey
              navigate({
                to: '/cosmetics-store/shop',
                search: { ...(category ? { category } : {}), ...(next === 'featured' ? {} : { sort: next }) },
                replace: true,
                resetScroll: false,
              })
            }}
          >
            {sortOptions.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className={styles.count} aria-live="polite">
        {list.length} {list.length === 1 ? 'product' : 'products'}
      </p>

      <div className={styles.grid} key={`${category}-${sort}`}>
        {list.map((p, i) => (
          <FragmentWithTile key={p.slug} showTile={showTile && i === 6}>
            <ProductCard product={p} delay={(i % 3) * 0.07} priority={i < 3} />
          </FragmentWithTile>
        ))}
      </div>
    </div>
  )
}

function FragmentWithTile({ showTile, children }: { showTile: boolean; children: React.ReactNode }) {
  return (
    <>
      {showTile && (
        <aside className={styles.tile} data-reveal>
          <div className={styles.tileImg} data-reveal-img>
            <img src={media.editorialTile} alt="" loading="lazy" />
          </div>
          <div className={styles.tileText}>
            <span className={ui.eyebrow}>Refill program</span>
            <p className={styles.tileTitle}>
              Refill, <em>don’t rebuy.</em>
            </p>
            <p className={styles.tileBody}>
              Every bottle can be refilled at 30% less. Same formula, a fraction of the packaging.
            </p>
          </div>
        </aside>
      )}
      {children}
    </>
  )
}

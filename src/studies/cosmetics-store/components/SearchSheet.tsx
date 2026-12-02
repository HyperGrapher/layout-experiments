import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { useStore } from '../cart'
import { categories, formatPrice, priceFrom, products } from '../data'
import { CloseIcon, SearchIcon } from './Icons'
import { useSheet } from './useSheet'
import ui from '../ui.module.css'
import styles from './Overlays.module.css'

const popular = ['Niacinamide', 'Retinal', 'SPF', 'Ceramides', 'Refill']

export function SearchSheet() {
  const { panel, openPanel } = useStore()
  const open = panel === 'search'
  const root = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  useSheet({ open, root, panel: sheet, overlay, from: { y: '-100%' }, stagger: '[data-item]' })

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return products.filter((p) => p.badge === 'Bestseller' || p.badge === 'New').slice(0, 4)
    return products
      .filter((p) =>
        [p.name, p.tagline, p.category, p.description, ...p.keyIngredients.map((k) => k.name), ...p.sizes.map((s) => s.label)]
          .join(' ')
          .toLowerCase()
          .includes(term),
      )
      .slice(0, 8)
  }, [q])

  return (
    <div ref={root} className={styles.sheetRoot} aria-hidden={!open}>
      <div ref={overlay} className={styles.overlay} onClick={() => openPanel(null)} />
      <div ref={sheet} className={styles.search} role="dialog" aria-modal="true" aria-label="Search" tabIndex={-1}>
        <div className={styles.searchInner}>
          <form
            className={styles.searchForm}
            onSubmit={(e) => {
              e.preventDefault()
              if (results[0] && q.trim())
                navigate({ to: '/cosmetics-store/product/$slug', params: { slug: results[0].slug } })
            }}
          >
            <SearchIcon width={26} height={26} />
            <input
              data-autofocus
              className={styles.searchInput}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, ingredients…"
              aria-label="Search products"
              autoComplete="off"
              spellCheck={false}
            />
            <button type="button" className={ui.iconBtn} onClick={() => openPanel(null)} aria-label="Close search">
              <CloseIcon />
            </button>
          </form>

          <div className={styles.searchCols}>
            <div className={styles.searchAside}>
              <div data-item>
                <span className={ui.eyebrow}>Popular</span>
                <div className={styles.chips}>
                  {popular.map((p) => (
                    <button key={p} type="button" className={styles.chip} onClick={() => setQ(p)}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div data-item>
                <span className={ui.eyebrow}>Categories</span>
                <ul className={styles.searchCats}>
                  {categories.map((c) => (
                    <li key={c.key}>
                      <Link to="/cosmetics-store/shop" search={{ category: c.key }} className={ui.link}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.searchResults}>
              <span className={ui.eyebrow} data-item>
                {q.trim() ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Most loved'}
              </span>
              {results.length === 0 ? (
                <p className={styles.noResults}>
                  Nothing for “{q}”. Try an ingredient, like <em>ceramides</em>.
                </p>
              ) : (
                <ul className={styles.resultGrid}>
                  {results.map((p) => (
                    <li key={p.slug} data-item>
                      <Link to="/cosmetics-store/product/$slug" params={{ slug: p.slug }} className={styles.result}>
                        <span className={styles.resultImg}>
                          <img src={p.images[0]} alt="" />
                        </span>
                        <span className={styles.resultName}>{p.name}</span>
                        <span className={styles.lineMeta}>{formatPrice(priceFrom(p))}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

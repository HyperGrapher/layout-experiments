import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useStore } from '../cart'
import { formatPrice, priceFrom } from '../data'
import type { Product } from '../data'
import { CheckIcon, PlusIcon } from './Icons'
import styles from './ProductCard.module.css'

type Props = { product: Product; delay?: number; priority?: boolean }

export function ProductCard({ product, delay = 0, priority = false }: Props) {
  const { add } = useStore()
  const [added, setAdded] = useState(false)
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const size = product.sizes[0]
  const multi = product.sizes.length > 1

  const quickAdd = () => {
    add(product.slug, size.label)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className={styles.card} data-reveal data-delay={delay}>
      <div className={styles.media}>
        <Link
          to="/cosmetics-store/product/$slug"
          params={{ slug: product.slug }}
          className={styles.mediaLink}
          aria-label={product.name}
        >
          <img
            src={product.images[0]}
            alt=""
            className={styles.img}
            loading={priority ? 'eager' : 'lazy'}
          />
          <img src={product.images[1]} alt="" className={styles.imgAlt} loading="lazy" />
        </Link>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        <button
          type="button"
          className={styles.quick}
          data-added={added}
          onClick={quickAdd}
          aria-label={`Add ${product.name}, ${size.label}, to bag`}
        >
          <span className={styles.quickIcon}>{added ? <CheckIcon width={16} /> : <PlusIcon width={16} />}</span>
          <span className={styles.quickText}>{added ? 'Added to bag' : `Quick add · ${size.label}`}</span>
        </button>
      </div>

      <div className={styles.meta}>
        <Link to="/cosmetics-store/product/$slug" params={{ slug: product.slug }} className={styles.name}>
          {product.name}
        </Link>
        <span className={styles.price}>
          {multi && <span className={styles.from}>from </span>}
          {formatPrice(priceFrom(product))}
        </span>
      </div>
      <p className={styles.tagline}>{product.tagline}</p>
    </article>
  )
}

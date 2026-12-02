import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useStore } from '../cart'
import { FREE_SHIPPING, categories, formatPrice, getProduct, products } from '../data'
import type { Product } from '../data'
import { ProductCard } from '../components/ProductCard'
import { Stars } from '../components/Icons'
import { useReveal } from '../components/useReveal'
import ui from '../ui.module.css'
import styles from './Product.module.css'

export function ProductPage({ slug }: { slug: string }) {
  const product = getProduct(slug)
  if (!product) return <NotFound />
  // key resets size/qty state when moving between products
  return <ProductView key={product.slug} product={product} />
}

function ProductView({ product }: { product: Product }) {
  const root = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLButtonElement>(null)
  const { add, openPanel } = useStore()
  const [sizeIdx, setSizeIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)
  const [slide, setSlide] = useState(0)
  const [stickyOn, setStickyOn] = useState(false)
  useReveal(root, [product.slug])

  const size = product.sizes[sizeIdx]
  const cat = categories.find((c) => c.key === product.category)!
  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category) || a.featured - b.featured)
    .slice(0, 4)

  // the price "ticks" when switching size
  useGSAP(
    () => {
      gsap.fromTo('[data-price]', { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out' })
    },
    { scope: root, dependencies: [sizeIdx] },
  )

  // intro for the buy box
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-buy] > *', { y: 24, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.05, delay: 0.1 })
      })
    },
    { scope: root },
  )

  // sticky add-to-bag bar once the main button scrolls out of view
  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setStickyOn(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const addToBag = () => {
    if (adding) return
    setAdding(true)
    add(product.slug, size.label, qty)
    window.setTimeout(() => {
      setAdding(false)
      openPanel('cart')
      setQty(1)
    }, 550)
  }

  const onGalleryScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    setSlide(Math.round(el.scrollLeft / el.clientWidth))
  }

  return (
    <div ref={root}>
      <div className={`${ui.container} ${styles.layout}`}>
        {/* ------------------------------------------------------- gallery */}
        <div className={styles.galleryWrap}>
          <div className={styles.gallery} onScroll={onGalleryScroll}>
            {product.images.map((src, i) => (
              <figure key={src + i} className={styles.shot} data-reveal-img={i > 0 ? '' : undefined}>
                <img src={src} alt={i === 0 ? product.name : ''} loading={i === 0 ? 'eager' : 'lazy'} />
                {i === 0 && product.badge && <span className={styles.badge}>{product.badge}</span>}
              </figure>
            ))}
            <figure className={`${styles.shot} ${styles.shotNote}`} data-reveal>
              <span className={ui.eyebrow}>Texture</span>
              <p>{product.texture}</p>
              <span className={ui.eyebrow}>Best for</span>
              <p>{product.skin}</p>
            </figure>
          </div>
          <div className={styles.dots} aria-hidden>
            {[...product.images, 'note'].map((_, i) => (
              <span key={i} data-on={i === slide} />
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------- buy box */}
        <aside className={styles.buy} data-buy>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link to="/cosmetics-store/shop" search={{}} className={ui.link}>
              Shop
            </Link>
            <span aria-hidden>/</span>
            <Link to="/cosmetics-store/shop" search={{ category: cat.key }} className={ui.link}>
              {cat.label}
            </Link>
          </nav>

          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.tagline}>{product.tagline}</p>

          <a href="#reviews" className={styles.rating}>
            <Stars value={product.rating} />
            <span>{product.rating.toFixed(1)}</span>
            <span className={styles.ratingCount}>{product.reviews.toLocaleString('en')} reviews</span>
          </a>

          <p className={styles.desc}>{product.description}</p>

          <div className={styles.priceRow}>
            <span className={styles.priceClip}>
              <span className={styles.price} data-price key={sizeIdx}>
                {formatPrice(size.price * qty)}
              </span>
            </span>
            {qty > 1 && <span className={styles.each}>{formatPrice(size.price)} each</span>}
          </div>

          {product.sizes.length > 1 && (
            <fieldset className={styles.sizes}>
              <legend className={ui.eyebrow}>Size</legend>
              <div className={styles.sizeOpts} style={{ ['--n' as string]: product.sizes.length, ['--i' as string]: sizeIdx }}>
                <span className={styles.sizeThumb} aria-hidden />
                {product.sizes.map((s, i) => (
                  <label key={s.label} className={styles.sizeOpt} data-on={i === sizeIdx}>
                    <input
                      type="radio"
                      name="size"
                      value={s.label}
                      checked={i === sizeIdx}
                      onChange={() => setSizeIdx(i)}
                      className={ui.srOnly}
                    />
                    <span>{s.label}</span>
                    <span className={styles.sizePrice}>{formatPrice(s.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className={styles.addRow}>
            <div className={ui.stepper} role="group" aria-label="Quantity">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
                −
              </button>
              <output aria-live="polite">{qty}</output>
              <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} disabled={qty >= 9} aria-label="Increase quantity">
                +
              </button>
            </div>
            <button
              ref={ctaRef}
              type="button"
              className={`${ui.btn} ${ui.btnSolid} ${styles.addBtn}`}
              onClick={addToBag}
              data-adding={adding}
            >
              <span className={styles.addLabel}>
                {adding ? 'Adding…' : <>Add to bag <span className={styles.addDot}>·</span> {formatPrice(size.price * qty)}</>}
              </span>
            </button>
          </div>

          <ul className={styles.perks}>
            <li>Complimentary shipping over {formatPrice(FREE_SHIPPING)}</li>
            <li>Free returns within 30 days, even opened</li>
            <li>Refillable glass · refills 30% less</li>
          </ul>

          <div className={styles.accordions}>
            <Accordion title="Key ingredients" defaultOpen>
              <ul className={styles.ingList}>
                {product.keyIngredients.map((k) => (
                  <li key={k.name}>
                    <span>{k.name}</span>
                    <span className={styles.ingNote}>{k.note}</span>
                  </li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="How to use">
              <p>{product.howTo}</p>
            </Accordion>
            <Accordion title="Full ingredient list">
              <p className={styles.inci}>{product.inci}</p>
            </Accordion>
            <Accordion title="Shipping & returns">
              <p>
                Orders placed before 2pm leave our Lisbon studio the same day. Delivery in 2–4 working days across the
                EU. Returns are free within 30 days, opened or not.
              </p>
            </Accordion>
          </div>
        </aside>
      </div>

      {/* --------------------------------------------------------- results */}
      {product.results && (
        <section className={`${ui.container} ${styles.results}`}>
          <span className={ui.eyebrow} data-reveal>
            Results, measured
          </span>
          <dl className={styles.resultGrid}>
            {product.results.map((r, i) => (
              <div key={r.text} data-reveal data-delay={i * 0.08}>
                <dt>{r.value}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.footnote} data-reveal>
            Independent consumer study, 28 days. Individual results vary.
          </p>
        </section>
      )}

      {/* --------------------------------------------------------- reviews */}
      <section id="reviews" className={`${ui.container} ${styles.reviews}`}>
        <div className={styles.reviewSummary} data-reveal>
          <span className={styles.bigRating}>{product.rating.toFixed(1)}</span>
          <Stars value={product.rating} />
          <span className={styles.ratingCount}>Based on {product.reviews.toLocaleString('en')} reviews</span>
          <RatingBars rating={product.rating} />
        </div>
        <ul className={styles.reviewList}>
          {sampleReviews(product).map((r, i) => (
            <li key={i} className={styles.review} data-reveal data-delay={i * 0.06}>
              <div className={styles.reviewHead}>
                <Stars value={r.stars} />
                <span className={styles.reviewDate}>{r.date}</span>
              </div>
              <p className={styles.reviewTitle}>{r.title}</p>
              <p className={styles.reviewBody}>{r.body}</p>
              <span className={styles.reviewer}>
                {r.name} · <span className={styles.verified}>Verified buyer</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* --------------------------------------------------------- related */}
      <section className={`${ui.container} ${styles.related}`}>
        <div className={styles.relatedHead}>
          <h2 className={ui.h2} data-reveal>
            Pairs well <em>with.</em>
          </h2>
          <Link to="/cosmetics-store/shop" search={{}} className={`${ui.link} ${ui.linkUnderlined}`} data-reveal>
            Shop all <span className={ui.arrow}>→</span>
          </Link>
        </div>
        <div className={styles.relatedGrid}>
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={i * 0.07} />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ sticky add-to-bag */}
      <div className={styles.sticky} data-on={stickyOn} aria-hidden={!stickyOn}>
        <div className={styles.stickyInner}>
          <img src={product.images[0]} alt="" className={styles.stickyImg} />
          <div className={styles.stickyText}>
            <span>{product.name}</span>
            <span className={styles.ratingCount}>
              {size.label} · {formatPrice(size.price)}
            </span>
          </div>
          <button
            type="button"
            className={`${ui.btn} ${ui.btnSolid} ${styles.stickyBtn}`}
            onClick={addToBag}
            tabIndex={stickyOn ? 0 : -1}
          >
            {adding ? 'Adding…' : 'Add to bag'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------- */

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const body = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useGSAP(
    () => {
      const el = body.current!
      if (first.current) {
        first.current = false
        gsap.set(el, { height: open ? 'auto' : 0 })
        return
      }
      gsap.to(el, { height: open ? 'auto' : 0, duration: 0.6, ease: 'expo.inOut' })
      if (open) gsap.fromTo(el.firstElementChild, { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, delay: 0.15, ease: 'expo.out' })
    },
    { dependencies: [open] },
  )

  return (
    <div className={styles.acc} data-open={open}>
      <button type="button" className={styles.accBtn} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <span className={styles.accIcon} aria-hidden />
      </button>
      <div ref={body} className={styles.accBody}>
        <div className={styles.accInner}>{children}</div>
      </div>
    </div>
  )
}

function RatingBars({ rating }: { rating: number }) {
  // plausible distribution derived from the average
  const five = Math.round((rating - 4) * 100 * 0.9)
  const dist = [five, Math.round((100 - five) * 0.7), Math.round((100 - five) * 0.18), 3, 2]
  return (
    <ul className={styles.bars}>
      {dist.map((pct, i) => (
        <li key={i}>
          <span>{5 - i}</span>
          <span className={styles.barTrack}>
            <span className={styles.barFill} style={{ transform: `scaleX(${pct / 100})` }} data-reveal-line />
          </span>
          <span className={styles.barPct}>{pct}%</span>
        </li>
      ))}
    </ul>
  )
}

function sampleReviews(p: Product) {
  return [
    {
      stars: 5,
      date: 'November 2026',
      title: 'Finally, nothing to complain about',
      body: `I’ve used the ${p.name} morning and night for six weeks. No irritation at all, and the difference is obvious in daylight.`,
      name: 'Leonor P.',
    },
    {
      stars: 5,
      date: 'October 2026',
      title: 'Does what it says',
      body: 'Unscented, absorbs fast, sits well under SPF. I bought the refill before the first bottle was finished.',
      name: 'Tom W.',
    },
    {
      stars: 4,
      date: 'September 2026',
      title: 'Great formula, wish it were bigger',
      body: 'Works beautifully on my sensitive skin. I go through it a bit quickly, so the larger size or refill makes more sense.',
      name: 'Sara M.',
    },
  ]
}

function NotFound() {
  return (
    <div className={`${ui.container} ${styles.notFound}`}>
      <span className={ui.eyebrow}>404</span>
      <h1 className={ui.h1}>
        This one’s <em>not on the shelf.</em>
      </h1>
      <Link to="/cosmetics-store/shop" search={{}} className={`${ui.btn} ${ui.btnSolid}`}>
        Back to the shop
      </Link>
    </div>
  )
}

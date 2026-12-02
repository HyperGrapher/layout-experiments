import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { useStore } from '../cart'
import { categories, formatPrice, getProduct, media, priceFrom, products, reviews, ritual } from '../data'
import { ProductCard } from '../components/ProductCard'
import { Stars } from '../components/Icons'
import { useReveal } from '../components/useReveal'
import ui from '../ui.module.css'
import styles from './Home.module.css'

gsap.registerPlugin(SplitText, useGSAP)

const values = [
  { title: 'Fragrance-free', text: 'Nothing added to make it smell nice. Your skin doesn’t care how it smells.' },
  { title: 'Refillable glass', text: 'Every bottle comes back to us. Refills cost 30% less, forever.' },
  { title: 'Clinically tested', text: 'Each formula is tested on at least 30 people over 28 days.' },
  { title: 'Made in Lisbon', text: 'Small batches, poured twelve minutes from our studio.' },
]

export function HomePage() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)

  const bestsellers = [...products].sort((a, b) => a.featured - b.featured).slice(0, 4)
  const hero = getProduct('niacinamide-10-serum')!
  const spotlight = hero

  // hero intro
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('[data-hero-title]', { type: 'lines', mask: 'lines' })
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.fromTo(
          '[data-hero-img]',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' },
        )
          .fromTo('[data-hero-img] img', { scale: 1.3 }, { scale: 1, duration: 2.2 }, 0.2)
          .from(split.lines, { yPercent: 110, duration: 1.3, stagger: 0.09 }, 0.5)
          .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.85)
          .from('[data-hero-chip]', { y: 24, autoAlpha: 0, duration: 1 }, 1.2)
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      {/* --------------------------------------------------------------- hero */}
      <section className={`${ui.container} ${styles.hero}`}>
        <div className={styles.heroText}>
          <span className={ui.eyebrow} data-hero-fade>
            No. 04 — The spring edit
          </span>
          <h1 className={`${ui.h1} ${styles.heroTitle}`} data-hero-title>
            Skincare, reduced to <em>what works.</em>
          </h1>
          <p className={ui.lead} data-hero-fade>
            Twelve formulas. One active each, at a concentration that does something, in a base your skin barely
            notices. No fragrance, no filler, no forty-step routine.
          </p>
          <div className={styles.heroCtas} data-hero-fade>
            <Link to="/cosmetics-store/shop" className={`${ui.btn} ${ui.btnSolid}`}>
              Shop bestsellers
            </Link>
            <Link to="/cosmetics-store/about" className={`${ui.link} ${ui.linkUnderlined}`}>
              Our approach <span className={ui.arrow}>→</span>
            </Link>
          </div>
          <dl className={styles.heroStats} data-hero-fade>
            <div>
              <dt>Formulas</dt>
              <dd>12</dd>
            </div>
            <div>
              <dt>Added fragrance</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>Average rating</dt>
              <dd>4.8</dd>
            </div>
          </dl>
        </div>

        <figure className={styles.heroFigure}>
          <div className={styles.heroImg} data-hero-img>
            <img src={media.hero} alt="Niacinamide serum in morning light" />
          </div>
          <Link
            to="/cosmetics-store/product/$slug"
            params={{ slug: hero.slug }}
            className={styles.heroChip}
            data-hero-chip
          >
            <img src={hero.images[1]} alt="" />
            <span className={styles.heroChipText}>
              <span>{hero.name}</span>
              <span className={styles.heroChipPrice}>{formatPrice(priceFrom(hero))}</span>
            </span>
            <span className={styles.heroChipArrow} aria-hidden>
              →
            </span>
          </Link>
          <figcaption className={styles.caption} data-hero-fade>
            <span>Fig. 01</span>
            <span>Morning light, Lisbon studio</span>
          </figcaption>
        </figure>
      </section>

      {/* ------------------------------------------------------------- values */}
      <section className={`${ui.container} ${styles.values}`} aria-label="What we stand for">
        {values.map((v, i) => (
          <div key={v.title} className={styles.value} data-reveal data-delay={i * 0.08}>
            <span className={styles.valueNum}>0{i + 1}</span>
            <h3 className={styles.valueTitle}>{v.title}</h3>
            <p className={styles.valueText}>{v.text}</p>
          </div>
        ))}
      </section>

      {/* -------------------------------------------------------- bestsellers */}
      <section className={`${ui.container} ${styles.section}`}>
        <div className={styles.sectionHead}>
          <div>
            <span className={ui.eyebrow} data-reveal>
              Most loved
            </span>
            <h2 className={ui.h2} data-reveal>
              The ones people <em>reorder.</em>
            </h2>
          </div>
          <Link to="/cosmetics-store/shop" className={`${ui.link} ${ui.linkUnderlined}`} data-reveal>
            Shop all {products.length} <span className={ui.arrow}>→</span>
          </Link>
        </div>
        <div className={styles.grid4}>
          {bestsellers.map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={i * 0.08} />
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- shop by step */}
      <CategoryList />

      {/* ------------------------------------------------------------- ritual */}
      <Ritual />

      {/* ----------------------------------------------- ingredient spotlight */}
      <section className={`${ui.container} ${styles.spotlight}`}>
        <div className={styles.spotImg} data-reveal-img>
          <img src={media.ingredient} alt="" loading="lazy" />
        </div>
        <div className={styles.spotText}>
          <span className={ui.eyebrow} data-reveal>
            Ingredient focus
          </span>
          <h2 className={ui.h2} data-reveal>
            Niacinamide, at a dose that <em>does something.</em>
          </h2>
          <p className={ui.lead} data-reveal>
            Most serums put niacinamide on the label and a trace in the bottle. Ours is ten percent, buffered with zinc
            and panthenol, tested for four weeks on forty-two people with visible pores.
          </p>
          <dl className={styles.results}>
            {spotlight.results!.map((r, i) => (
              <div key={r.text} className={styles.result} data-reveal data-delay={i * 0.08}>
                <dt>{r.value}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
          <Link
            to="/cosmetics-store/product/$slug"
            params={{ slug: spotlight.slug }}
            className={`${ui.btn}`}
            data-reveal
          >
            Discover the serum <span className={ui.arrow}>→</span>
          </Link>
          <p className={styles.footnote} data-reveal>
            *Independent consumer study, 42 participants, 28 days.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------ reviews */}
      <Reviews />

      {/* ------------------------------------------------------------- two-up */}
      <section className={`${ui.container} ${styles.twoUp}`}>
        <PromoCard
          image={media.refill}
          eyebrow="Refill program"
          title="Keep the bottle. Refill for 30% less."
          text="Every Aube bottle is made to come back. Order a refill pouch, or bring it to the studio."
          cta="How refills work"
        />
        <PromoCard
          image={media.consult}
          eyebrow="Skin consultation"
          title="Twenty minutes with someone who knows."
          text="Free video consultations with our formulators. No upsell, just an honest routine."
          cta="Book a session"
          delay={0.1}
        />
      </section>
    </div>
  )
}

/* --------------------------------------------------------------------------- */

function CategoryList() {
  const ref = useRef<HTMLElement>(null)
  const previews = categories.map((c) => products.find((p) => p.category === c.key)!.images[0])
  const [active, setActive] = useState(-1)

  // the preview image trails the cursor with a little inertia
  const { contextSafe } = useGSAP({ scope: ref })
  const xTo = useRef<gsap.QuickToFunc | null>(null)
  const yTo = useRef<gsap.QuickToFunc | null>(null)
  useGSAP(
    () => {
      xTo.current = gsap.quickTo('[data-preview]', 'x', { duration: 0.7, ease: 'expo.out' })
      yTo.current = gsap.quickTo('[data-preview]', 'y', { duration: 0.7, ease: 'expo.out' })
    },
    { scope: ref },
  )

  const onMove = contextSafe((e: React.MouseEvent) => {
    const box = ref.current!.getBoundingClientRect()
    xTo.current?.(e.clientX - box.left)
    yTo.current?.(e.clientY - box.top)
  })

  const show = contextSafe((i: number) => {
    setActive(i)
    gsap.to('[data-preview]', { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' })
  })
  const hide = contextSafe(() => {
    setActive(-1)
    gsap.to('[data-preview]', { autoAlpha: 0, scale: 0.9, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
  })

  return (
    <section ref={ref} className={`${ui.container} ${styles.section} ${styles.cats}`} onMouseMove={onMove}>
      <div className={styles.catsHead}>
        <span className={ui.eyebrow} data-reveal>
          Shop by step
        </span>
      </div>
      <ul className={styles.catList} onMouseLeave={hide}>
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.key).length
          return (
            <li key={c.key} data-reveal data-delay={i * 0.05}>
              <Link
                to="/cosmetics-store/shop"
                search={{ category: c.key }}
                className={styles.catRow}
                data-dim={active !== -1 && active !== i}
                onMouseEnter={() => show(i)}
                onFocus={() => show(i)}
                onBlur={hide}
              >
                <span className={styles.catIndex}>0{i + 1}</span>
                <span className={styles.catName}>{c.label}</span>
                <span className={styles.catBlurb}>{c.blurb}</span>
                <span className={styles.catCount}>
                  {count} {count === 1 ? 'product' : 'products'}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      <div className={styles.preview} data-preview aria-hidden>
        {previews.map((src, i) => (
          <img key={i} src={src} alt="" data-on={i === active} />
        ))}
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------- */

function Ritual() {
  const { add } = useStore()
  const [added, setAdded] = useState<string | null>(null)
  const set = getProduct('daily-ritual-set')!

  return (
    <section className={styles.ritual}>
      <div className={`${ui.container} ${styles.ritualInner}`}>
        <div className={styles.ritualIntro}>
          <span className={ui.eyebrow} data-reveal>
            The ritual
          </span>
          <h2 className={ui.h2} data-reveal>
            Three steps. <em>Morning and night.</em>
          </h2>
          <p className={ui.lead} data-reveal>
            A routine short enough to keep. Start here, live with it for a month, then decide what else your skin
            actually needs.
          </p>
          <div className={styles.ritualCta} data-reveal>
            <Link to="/cosmetics-store/product/$slug" params={{ slug: set.slug }} className={`${ui.btn} ${ui.btnSolid}`}>
              Shop the set · {formatPrice(set.sizes[0].price)}
            </Link>
            <span className={styles.save}>Save €10 vs. separately</span>
          </div>
        </div>

        <ol className={styles.steps}>
          {ritual.map((s, i) => {
            const p = getProduct(s.slug)!
            const isAdded = added === p.slug
            return (
              <li key={s.step} className={styles.step} data-reveal data-delay={i * 0.06}>
                <Link
                  to="/cosmetics-store/product/$slug"
                  params={{ slug: p.slug }}
                  className={styles.stepImg}
                  tabIndex={-1}
                  aria-hidden
                >
                  <img src={p.images[2]} alt="" loading="lazy" />
                </Link>
                <div className={styles.stepBody}>
                  <span className={styles.stepNum}>Step {s.step}</span>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepText}>{s.text}</p>
                  <div className={styles.stepProduct}>
                    <Link
                      to="/cosmetics-store/product/$slug"
                      params={{ slug: p.slug }}
                      className={`${ui.link} ${ui.linkUnderlined}`}
                    >
                      {p.name}
                    </Link>
                    <span className={styles.stepPrice}>{formatPrice(priceFrom(p))}</span>
                    <button
                      type="button"
                      className={styles.stepAdd}
                      data-added={isAdded}
                      onClick={() => {
                        add(p.slug, p.sizes[0].label)
                        setAdded(p.slug)
                        window.setTimeout(() => setAdded((a) => (a === p.slug ? null : a)), 1500)
                      }}
                    >
                      {isAdded ? 'Added' : 'Add'}
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------- */

function Reviews() {
  const ref = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = reviews.length

  useEffect(() => {
    if (paused) return
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), 7000)
    return () => window.clearTimeout(t)
  }, [i, paused, n])

  useGSAP(
    () => {
      gsap.fromTo(
        '[data-quote] > *',
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: 0.08 },
      )
    },
    { scope: ref, dependencies: [i], revertOnUpdate: false },
  )

  const r = reviews[i]
  return (
    <section
      ref={ref}
      className={`${ui.container} ${styles.reviews}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Customer reviews"
    >
      <div className={styles.reviewTop} data-reveal>
        <Stars value={4.8} />
        <span>4.8 average from 9,600+ reviews</span>
      </div>
      <figure className={styles.quote} data-quote key={i} aria-live="polite">
        <blockquote>“{r.quote}”</blockquote>
        <figcaption>
          <span>{r.name}</span>
          <span className={styles.quoteDetail}>{r.detail}</span>
        </figcaption>
      </figure>
      <div className={styles.reviewNav} data-reveal>
        <button type="button" onClick={() => setI((v) => (v - 1 + n) % n)} aria-label="Previous review">
          ←
        </button>
        <span className={styles.reviewCount}>
          {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <button type="button" onClick={() => setI((v) => (v + 1) % n)} aria-label="Next review">
          →
        </button>
        <span className={styles.reviewBar} data-paused={paused} key={`bar-${i}-${paused}`} />
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------- */

function PromoCard(props: { image: string; eyebrow: string; title: string; text: string; cta: string; delay?: number }) {
  const { notify } = useStore()
  return (
    <a
      href="#"
      className={styles.promo}
      onClick={(e) => {
        e.preventDefault()
        notify(`${props.eyebrow} isn’t part of this demo`)
      }}
    >
      <span className={styles.promoImg} data-reveal-img data-delay={props.delay}>
        <img src={props.image} alt="" loading="lazy" />
      </span>
      <span className={ui.eyebrow} data-reveal>
        {props.eyebrow}
      </span>
      <span className={styles.promoTitle} data-reveal>
        {props.title}
      </span>
      <span className={styles.promoText} data-reveal>
        {props.text}
      </span>
      <span className={`${ui.link} ${ui.linkUnderlined} ${styles.promoCta}`} data-reveal>
        {props.cta} <span className={ui.arrow}>→</span>
      </span>
    </a>
  )
}

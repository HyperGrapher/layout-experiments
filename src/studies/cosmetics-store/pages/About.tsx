import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { media } from '../data'
import { useReveal } from '../components/useReveal'
import ui from '../ui.module.css'
import styles from './About.module.css'

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP)

const principles = [
  {
    title: 'One active, done properly',
    text: 'Each formula is built around a single ingredient at a dose with evidence behind it. Everything else is there to keep it stable and comfortable.',
  },
  {
    title: 'Nothing for the shelf',
    text: 'No fragrance, no colourants, no “hero botanicals” at 0.001%. If it doesn’t do anything for your skin, it doesn’t go in.',
  },
  {
    title: 'Glass that comes back',
    text: 'Every bottle is refillable. Bring it to the studio, or order a pouch. We wash, sterilise and reuse what you send back.',
  },
  {
    title: 'Small, slow, local',
    text: 'We pour in batches of 800 in Lisbon. It takes longer, but we know every person who touches the formula.',
  },
]

export function AboutPage() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)

  // the manifesto paragraph "inks in" word by word as you scroll
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('[data-manifesto]', { type: 'words' })
        gsap.fromTo(
          split.words,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: '[data-manifesto]', start: 'top 80%', end: 'bottom 45%', scrub: true },
          },
        )
        gsap.to('[data-parallax] img', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: '[data-parallax]', start: 'top bottom', end: 'bottom top', scrub: true },
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <section className={`${ui.container} ${styles.hero}`}>
        <span className={ui.eyebrow} data-reveal>
          About Aube
        </span>
        <h1 className={`${ui.h1} ${styles.title}`} data-reveal data-delay={0.05}>
          We started by <em>taking things out.</em>
        </h1>
      </section>

      <div className={styles.heroImg} data-parallax data-reveal-img>
        <img src={media.aboutHero} alt="" />
      </div>

      <section className={`${ui.container} ${styles.manifesto}`}>
        <span className={ui.eyebrow}>Founded 2019, Lisbon</span>
        <p data-manifesto>
          Aube began in a small kitchen lab with a simple frustration: every serum we loved came wrapped in perfume,
          filler and promises. So we wrote a shorter list. Twelve formulas, each built around one ingredient that
          works, in packaging designed to come back to us.
        </p>
      </section>

      <section className={`${ui.container} ${styles.principles}`}>
        <h2 className={ui.h2} data-reveal>
          Four rules we <em>don’t bend.</em>
        </h2>
        <ol className={styles.list}>
          {principles.map((p, i) => (
            <li key={p.title} className={styles.item} data-reveal data-delay={(i % 2) * 0.08}>
              <span className={styles.num}>0{i + 1}</span>
              <h3 className={styles.itemTitle}>{p.title}</h3>
              <p className={styles.itemText}>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${ui.container} ${styles.pair}`}>
        <div className={styles.pairA} data-reveal-img>
          <img src={media.aboutA} alt="" loading="lazy" />
        </div>
        <div className={styles.pairText}>
          <blockquote className={styles.quote} data-reveal>
            “The best formula is the one where you can explain why every ingredient is there.”
          </blockquote>
          <span className={styles.byline} data-reveal>
            Inês Duarte, co-founder &amp; formulator
          </span>
          <div className={styles.pairB} data-reveal-img data-delay={0.1}>
            <img src={media.aboutB} alt="" loading="lazy" />
          </div>
        </div>
      </section>

      <section className={`${ui.container} ${styles.numbers}`}>
        {[
          ['12', 'formulas, and no plans for a thirteenth'],
          ['41k', 'bottles refilled since 2021'],
          ['800', 'units per batch, poured by hand'],
        ].map(([n, t], i) => (
          <div key={n} className={styles.number} data-reveal data-delay={i * 0.08}>
            <span>{n}</span>
            <p>{t}</p>
          </div>
        ))}
      </section>

      <section className={`${ui.container} ${styles.cta}`}>
        <h2 className={ui.h2} data-reveal>
          Start with <em>one bottle.</em>
        </h2>
        <p className={ui.lead} data-reveal>
          If you’re not sure where to begin, our serum and barrier cream are where most people start.
        </p>
        <Link to="/cosmetics-store/shop" search={{}} className={`${ui.btn} ${ui.btnSolid}`} data-reveal>
          Shop the range <span className={ui.arrow}>→</span>
        </Link>
      </section>
    </div>
  )
}

import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { heroImages, images } from '../menuData'
import { RollText } from './RollText'
import styles from './Hero.module.css'

gsap.registerPlugin(SplitText, ScrollTrigger, useGSAP)

const press = ['FORMA', 'Plan/Section', 'NORD', 'Concrete Quarterly', 'atlas']

const work = [
  { img: images.img05, title: 'Hemisphere Science Hall', place: 'Valencia', year: '2026' },
  { img: images.img04, title: 'Wave Library', place: 'Baku', year: '2025' },
  { img: images.img03, title: 'Printworks Offices', place: 'Lyon', year: '2024' },
  { img: images.img07, title: 'Cantilever House', place: 'Porto', year: '2023' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const split = SplitText.create('[data-headline]', { type: 'lines,words', mask: 'lines' })
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.3 })
      tl.from('[data-eyebrow]', { y: 16, autoAlpha: 0, duration: 0.8 })
        .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.045 }, '<0.05')
        .from('[data-fade]', { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, '<0.35')
        .from(
          '[data-strip-item]',
          { y: 120, autoAlpha: 0, rotate: (i) => (i - 2) * 4, duration: 1.3, stagger: 0.06 },
          '<0.1',
        )

      // gentle parallax on the strip as the hero scrolls away
      gsap.to('[data-strip]', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.utils.toArray<HTMLElement>('[data-work]').forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'expo.out',
          delay: (i % 2) * 0.1,
          scrollTrigger: { trigger: card, start: 'top 90%' },
        })
      })

      return () => split.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className={styles.hero}>
      <div className={styles.inner}>
        <a href="#" data-eyebrow data-roll className={styles.eyebrow} onClick={(e) => e.preventDefault()}>
          <span className={styles.dot} />
          <RollText text="Hemisphere Science Hall opens in Valencia" />
          <span aria-hidden>→</span>
        </a>

        <h1 data-headline className={styles.title}>
          Architecture that holds its ground.
        </h1>

        <p data-fade className={styles.lead}>
          We design cultural, civic and residential buildings that age well, from a studio of forty in
          an old printworks. Hover the menu above to explore.
        </p>

        <div data-fade className={styles.buttons}>
          <a href="#" data-roll className={styles.primary} onClick={(e) => e.preventDefault()}>
            <RollText text="Start a project" />
          </a>
          <a href="#" data-roll className={styles.secondary} onClick={(e) => e.preventDefault()}>
            <RollText text="See selected work" />
          </a>
        </div>

        <div data-fade className={styles.press}>
          <span className={styles.pressLabel}>Featured in</span>
          {press.map((p) => (
            <span key={p} className={styles.pressName}>
              {p}
            </span>
          ))}
        </div>
      </div>

      <div data-strip className={styles.strip} aria-hidden>
        {heroImages.map((src, i) => (
          <div key={src} data-strip-item className={styles.stripItem} style={{ ['--o' as string]: Math.abs(i - 2) }}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>

      <div className={styles.work}>
        <div className={styles.workHead}>
          <h2 className={styles.workTitle}>Selected work</h2>
          <p className={styles.workText}>
            Scroll down a little: the navbar condenses into its boxed state so it stays readable over
            content.
          </p>
        </div>
        <div className={styles.workGrid}>
          {work.map((w) => (
            <a key={w.title} href="#" data-work className={styles.workCard} onClick={(e) => e.preventDefault()}>
              <span className={styles.workImg}>
                <img src={w.img} alt="" loading="lazy" />
              </span>
              <span className={styles.workMeta}>
                <span>{w.title}</span>
                <span className={styles.workPlace}>
                  {w.place} · {w.year}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

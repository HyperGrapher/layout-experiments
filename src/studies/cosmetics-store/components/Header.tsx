import { useEffect, useRef, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useStore } from '../cart'
import { FREE_SHIPPING, formatPrice } from '../data'
import type { CategoryKey } from '../data'
import { BagIcon, SearchIcon } from './Icons'
import ui from '../ui.module.css'
import styles from './Header.module.css'

const messages = [
  `Complimentary shipping on orders over ${formatPrice(FREE_SHIPPING)}`,
  'Two deluxe samples with every order',
  'Refill any bottle for 30% less',
]

export function Header() {
  const { count, openPanel, notify, panel } = useStore()
  const headerRef = useRef<HTMLElement>(null)
  const bagRef = useRef<HTMLSpanElement>(null)
  const tickerRef = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const prevCount = useRef(count)

  // hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 240)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // rotating announcement
  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-msg]')
      gsap.set(items, { yPercent: 100, autoAlpha: 0 })
      gsap.set(items[0], { yPercent: 0, autoAlpha: 1 })
      const tl = gsap.timeline({ repeat: -1 })
      items.forEach((el, i) => {
        const next = items[(i + 1) % items.length]
        tl.to(el, { yPercent: -100, autoAlpha: 0, duration: 0.8, ease: 'expo.inOut' }, '+=4')
          .fromTo(next, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.inOut', immediateRender: false }, '<')
      })
    },
    { scope: tickerRef },
  )

  // let sticky elements below (shop filters, PDP buy box) follow the header
  const isHidden = hidden && !panel
  useEffect(() => {
    const root = headerRef.current?.parentElement
    root?.style.setProperty('--sticky-top', isHidden ? '0px' : 'var(--header-h)')
  }, [isHidden])

  // the bag count gives a small hop whenever it goes up
  useGSAP(() => {
    if (count > prevCount.current && bagRef.current) {
      gsap.fromTo(
        bagRef.current,
        { y: -6, scale: 1.25 },
        { y: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)' },
      )
    }
    prevCount.current = count
  }, [count])

  const navCls = `${ui.link} ${styles.navLink}`

  return (
    <>
      <div className={styles.announce} ref={tickerRef}>
        <div className={styles.ticker} aria-live="off">
          {messages.map((m) => (
            <span key={m} data-msg className={styles.msg}>
              {m}
            </span>
          ))}
        </div>
      </div>

      <header
        ref={headerRef}
        className={styles.header}
        data-hidden={hidden && !panel}
        data-scrolled={scrolled}
      >
        <div className={styles.row}>
          <nav className={styles.nav} aria-label="Primary">
            <NavLink label="Shop all" />
            <NavLink label="Serums" category="treat" />
            <NavLink label="Moisturisers" category="hydrate" />
            <NavLink label="Body" category="body" />
            <Link to="/cosmetics-store/about" className={`${navCls} ${styles.aboutLink}`}>
              About
            </Link>
          </nav>

          <button type="button" className={`${ui.link} ${styles.menuBtn}`} onClick={() => openPanel('menu')}>
            Menu
          </button>

          <Link to="/cosmetics-store" className={styles.logo} aria-label="Aube, home">
            Aube
          </Link>

          <div className={styles.actions}>
            <button type="button" className={`${ui.link} ${styles.textAction}`} onClick={() => openPanel('search')}>
              Search
              <kbd className={styles.kbd}>/</kbd>
            </button>
            <button
              type="button"
              className={`${ui.link} ${styles.textAction}`}
              onClick={() => notify('Accounts aren’t part of this demo')}
            >
              Account
            </button>
            <button
              type="button"
              className={`${ui.iconBtn} ${styles.iconOnly}`}
              aria-label="Search"
              onClick={() => openPanel('search')}
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className={styles.bag}
              onClick={() => openPanel('cart')}
              aria-label={`Bag, ${count} item${count === 1 ? '' : 's'}`}
            >
              <BagIcon />
              <span className={styles.bagLabel}>Bag</span>
              <span ref={bagRef} className={styles.bagCount} data-empty={count === 0}>
                {count}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

/** Shop link that is "active" only for its own category (or no category, for Shop all). */
function NavLink({ label, category }: { label: string; category?: CategoryKey }) {
  const active = useRouterState({
    select: (s) =>
      s.location.pathname === '/cosmetics-store/shop' &&
      (s.location.search as { category?: string }).category === category,
  })
  return (
    <Link
      to="/cosmetics-store/shop"
      search={category ? { category } : {}}
      className={`${ui.link} ${styles.navLink}`}
      data-current={active}
    >
      {label}
    </Link>
  )
}

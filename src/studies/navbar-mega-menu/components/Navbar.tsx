import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { navItems } from '../menuData'
import { MegaPanel } from './MegaPanel'
import { RollText } from './RollText'
import { ThemeToggle } from './ThemeToggle'
import type { Theme } from './ThemeToggle'
import styles from './Navbar.module.css'

gsap.registerPlugin(useGSAP)

type Props = { theme: Theme; onToggleTheme: () => void }

/** Box geometry for the "expanded" (boxed) state, scaled down on small screens. */
function boxMetrics() {
  const w = window.innerWidth
  if (w < 640) return { top: 8, side: 8, inner: 16, flatInner: 16 }
  if (w < 1100) return { top: 12, side: 20, inner: 28, flatInner: 24 }
  return { top: 16, side: 40, inner: 48, flatInner: 32 }
}

const CLOSE_DELAY = 160
const SCROLL_CONDENSE = 40

export function Navbar({ theme, onToggleTheme }: Props) {
  const headerRef = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const barBgRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const panelWrapRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])
  const paneRefs = useRef<(HTMLDivElement | null)[]>([])

  // Mutable animation state — kept out of React state so hovering never re-renders.
  const s = useRef({
    expanded: false,
    open: -1,
    hovering: false,
    scrolled: false,
    pillVisible: false,
    closeTimer: 0 as number | undefined,
    lastPointer: 'mouse',
  }).current

  const { contextSafe } = useGSAP(
    () => {
      gsap.set(panelRef.current, { height: 0 })
      gsap.set(paneRefs.current.filter(Boolean), { autoAlpha: 0 })
      gsap.set(barRef.current, { paddingLeft: boxMetrics().flatInner, paddingRight: boxMetrics().flatInner })
      gsap.set(barBgRef.current, { autoAlpha: 0 })
      gsap.set(overlayRef.current, { autoAlpha: 0 })
      gsap.set(pillRef.current, { autoAlpha: 0 })

      // Page-load entrance for the bar contents.
      gsap.from('[data-intro]', {
        y: -24,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.05,
        delay: 0.15,
        clearProps: 'transform',
      })
    },
    { scope: headerRef },
  )

  /* ------------------------------------------------------------------ */
  /*  Bar: flat full-width  <->  padded lighter box                      */
  /* ------------------------------------------------------------------ */

  const expand = contextSafe(() => {
    if (s.expanded) return
    s.expanded = true
    const m = boxMetrics()
    const ease = 'expo.out'
    gsap.to(headerRef.current, {
      paddingTop: m.top,
      paddingLeft: m.side,
      paddingRight: m.side,
      duration: 0.75,
      ease,
      overwrite: 'auto',
    })
    gsap.to(barRef.current, {
      paddingLeft: m.inner,
      paddingRight: m.inner,
      duration: 0.75,
      ease,
      overwrite: 'auto',
    })
    gsap.to(barBgRef.current, { autoAlpha: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
  })

  const collapse = contextSafe(() => {
    if (!s.expanded || s.scrolled) return
    s.expanded = false
    const ease = 'power3.inOut'
    gsap.to(headerRef.current, {
      paddingTop: 0,
      paddingLeft: 0,
      paddingRight: 0,
      duration: 0.6,
      ease,
      delay: 0.08,
      overwrite: 'auto',
    })
    const m = boxMetrics()
    gsap.to(barRef.current, {
      paddingLeft: m.flatInner,
      paddingRight: m.flatInner,
      duration: 0.6,
      ease,
      delay: 0.08,
      overwrite: 'auto',
    })
    gsap.to(barBgRef.current, {
      autoAlpha: 0,
      duration: 0.45,
      ease: 'power2.inOut',
      delay: 0.15,
      overwrite: 'auto',
    })
  })

  /* ------------------------------------------------------------------ */
  /*  Highlight pill that glides between top-level items                 */
  /* ------------------------------------------------------------------ */

  const movePill = contextSafe((i: number) => {
    const item = itemRefs.current[i]
    const list = pillRef.current?.parentElement
    if (!item || !list) return
    // measure against the list (not offsetLeft: transformed <li>s become offsetParents)
    const x = item.getBoundingClientRect().left - list.getBoundingClientRect().left
    const width = item.offsetWidth
    if (!s.pillVisible) {
      s.pillVisible = true
      gsap.set(pillRef.current, { x, width, scale: 0.85 })
      gsap.to(pillRef.current, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.35,
        ease: 'back.out(2)',
        overwrite: true,
      })
    } else {
      gsap.to(pillRef.current, {
        x,
        width,
        autoAlpha: 1,
        scale: 1,
        duration: 0.5,
        ease: 'expo.out',
        overwrite: true,
      })
    }
  })

  const hidePill = contextSafe(() => {
    if (!s.pillVisible) return
    s.pillVisible = false
    gsap.to(pillRef.current, {
      autoAlpha: 0,
      scale: 0.85,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true,
    })
  })

  /* ------------------------------------------------------------------ */
  /*  Mega panel                                                         */
  /* ------------------------------------------------------------------ */

  const staggerIn = (pane: HTMLElement, fromX: number, delay: number) => {
    gsap.fromTo(
      pane.querySelectorAll('[data-stagger]'),
      { x: fromX, y: fromX === 0 ? 14 : 0, autoAlpha: 0 },
      {
        x: 0,
        y: 0,
        autoAlpha: 1,
        duration: 0.6,
        ease: 'expo.out',
        stagger: 0.025,
        delay,
        overwrite: true,
      },
    )
  }

  const openPanel = contextSafe((i: number) => {
    const pane = paneRefs.current[i]
    if (!pane || i === s.open) return
    const prev = s.open
    s.open = i

    itemRefs.current.forEach((el, idx) => el?.setAttribute('aria-expanded', String(idx === i)))
    gsap.set(panelWrapRef.current, { pointerEvents: 'auto' })
    gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.5, ease: 'power2.out', overwrite: true })

    const height = pane.offsetHeight

    if (prev < 0) {
      // Fresh open: slide the panel down while its content drops in.
      gsap.set(paneRefs.current.filter(Boolean), { autoAlpha: 0 })
      gsap.set(pane, { autoAlpha: 1, x: 0, y: 0 })
      gsap.to(panelRef.current, {
        height,
        duration: 0.8,
        ease: 'expo.out',
        overwrite: true,
      })
      staggerIn(pane, 0, 0.08)
    } else {
      // Switching: old content exits sideways, new enters from the other side,
      // the panel morphs to the new height at the same time.
      const dir = i > prev ? 1 : -1
      const old = paneRefs.current[prev]
      if (old) {
        gsap.to(old, {
          x: -70 * dir,
          autoAlpha: 0,
          duration: 0.25,
          ease: 'power2.in',
          overwrite: true,
        })
      }
      gsap.fromTo(
        pane,
        { x: 80 * dir, autoAlpha: 0 },
        { x: 0, y: 0, autoAlpha: 1, duration: 0.65, ease: 'expo.out', delay: 0.16, overwrite: true },
      )
      staggerIn(pane, 30 * dir, 0.18)
      gsap.to(panelRef.current, {
        height,
        duration: 0.6,
        ease: 'power3.inOut',
        overwrite: true,
      })
    }
  })

  const closePanel = contextSafe(() => {
    const prev = s.open
    if (prev < 0) return
    s.open = -1

    itemRefs.current.forEach((el) => el?.setAttribute('aria-expanded', 'false'))
    gsap.set(panelWrapRef.current, { pointerEvents: 'none' })
    gsap.to(panelRef.current, { height: 0, duration: 0.55, ease: 'power3.inOut', overwrite: true })
    const old = paneRefs.current[prev]
    if (old) {
      gsap.to(old, { y: -16, autoAlpha: 0, duration: 0.3, ease: 'power2.in', overwrite: true })
    }
    gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.5, ease: 'power2.inOut', overwrite: true })
  })

  const closeAll = contextSafe(() => {
    window.clearTimeout(s.closeTimer)
    closePanel()
    hidePill()
    collapse()
  })

  /* ------------------------------------------------------------------ */
  /*  Event handlers                                                     */
  /* ------------------------------------------------------------------ */

  const onItemEnter = (i: number) => {
    window.clearTimeout(s.closeTimer)
    expand()
    movePill(i)
    if (navItems[i].panel) openPanel(i)
    else closePanel()
  }

  const onItemClick = (i: number) => {
    // Touch has no hover: let a tap toggle the panel instead.
    if (s.lastPointer !== 'touch') return
    if (s.open === i) closeAll()
    else onItemEnter(i)
  }

  const onNavLeave = () => {
    if (s.open >= 0) movePill(s.open)
    else hidePill()
  }

  const onHeaderEnter = () => {
    s.hovering = true
    window.clearTimeout(s.closeTimer)
  }

  const onHeaderLeave = () => {
    s.hovering = false
    window.clearTimeout(s.closeTimer)
    s.closeTimer = window.setTimeout(closeAll, CLOSE_DELAY)
  }

  // Escape to close, scroll-condense, keep panel height right on resize.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll()
    }
    const onScroll = () => {
      const scrolled = window.scrollY > SCROLL_CONDENSE
      if (scrolled === s.scrolled) return
      s.scrolled = scrolled
      if (scrolled) expand()
      else if (!s.hovering && s.open < 0) collapse()
    }
    const onResize = () => {
      const m = boxMetrics()
      if (s.expanded) {
        gsap.set(headerRef.current, { paddingTop: m.top, paddingLeft: m.side, paddingRight: m.side })
        gsap.set(barRef.current, { paddingLeft: m.inner, paddingRight: m.inner })
      } else {
        gsap.set(barRef.current, { paddingLeft: m.flatInner, paddingRight: m.flatInner })
      }
      const pane = paneRefs.current[s.open]
      if (pane) gsap.set(panelRef.current, { height: pane.offsetHeight })
      if (s.pillVisible && s.open >= 0) movePill(s.open)
    }
    const onPointer = (e: PointerEvent) => {
      s.lastPointer = e.pointerType
    }
    onScroll()
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('pointerdown', onPointer, { capture: true })
    return () => {
      window.clearTimeout(s.closeTimer)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointerdown', onPointer, { capture: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <div ref={overlayRef} className={styles.overlay} onClick={closeAll} aria-hidden />

      <header
        ref={headerRef}
        className={styles.header}
        onMouseEnter={onHeaderEnter}
        onMouseLeave={onHeaderLeave}
      >
        <div ref={barRef} className={styles.bar}>
          <div ref={barBgRef} className={styles.barBg} />

          <a href="#" className={styles.logo} data-intro onClick={(e) => e.preventDefault()}>
            <svg className={styles.logoMark} viewBox="0 0 32 32" aria-hidden>
              <path d="M4 28V16a12 12 0 0 1 24 0v12" />
              <path d="M10 28V16a6 6 0 0 1 12 0v12" />
            </svg>
            <span className={styles.logoText}>Arcform</span>
            <span className={styles.logoSub}>architects</span>
          </a>

          <nav className={styles.nav} aria-label="Main">
            <ul className={styles.navList} onMouseLeave={onNavLeave}>
              <span ref={pillRef} className={styles.pill} aria-hidden />
              {navItems.map((item, i) => (
                <li key={item.label} data-intro>
                  <button
                    ref={(el) => {
                      itemRefs.current[i] = el
                    }}
                    id={`nav-item-${i}`}
                    type="button"
                    data-roll
                    className={styles.navItem}
                    aria-expanded={item.panel ? false : undefined}
                    aria-controls={item.panel ? `nav-panel-${i}` : undefined}
                    onMouseEnter={() => onItemEnter(i)}
                    onFocus={() => onItemEnter(i)}
                    onClick={() => onItemClick(i)}
                  >
                    <RollText text={item.label} />
                    {item.badge && <span className={styles.badge}>{item.badge}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <span data-intro style={{ display: "inline-flex" }}>
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </span>
            <a
              href="#"
              data-roll
              data-intro
              className={styles.login}
              onClick={(e) => e.preventDefault()}
            >
              <RollText text="Login" />
            </a>
            <a
              href="#"
              data-roll
              data-intro
              className={styles.cta}
              onClick={(e) => e.preventDefault()}
            >
              <RollText text="Start a project" />
            </a>
          </div>
        </div>

        <div ref={panelWrapRef} className={styles.panelWrap}>
          <div ref={panelRef} className={styles.panel}>
            {navItems.map((item, i) =>
              item.panel ? (
                <MegaPanel
                  key={item.label}
                  ref={(el) => {
                    paneRefs.current[i] = el
                  }}
                  id={`nav-panel-${i}`}
                  labelledBy={`nav-item-${i}`}
                  panel={item.panel}
                />
              ) : null,
            )}
          </div>
        </div>
      </header>
    </>
  )
}

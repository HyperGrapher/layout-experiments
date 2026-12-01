import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import styles from './Navbar.module.css'

export type Theme = 'dark' | 'light'

/**
 * Sun/moon toggle. The sun's rays retract and the disc is "eaten" by a
 * sliding mask circle to become a moon, with a little spin.
 */
export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const first = useRef(true)

  useGSAP(
    () => {
      const dark = theme === 'dark'
      const d = first.current ? 0 : 0.6
      first.current = false
      const tl = gsap.timeline({ defaults: { duration: d, ease: 'expo.inOut' } })
      tl.to('[data-icon]', { rotate: dark ? -40 : 90 }, 0)
        .to('[data-mask]', { attr: { cx: dark ? 17.5 : 30, cy: dark ? 6.5 : -4 } }, 0)
        .to('[data-disc]', { attr: { r: dark ? 9 : 5 } }, 0)
        .to(
          '[data-ray]',
          {
            scale: dark ? 0 : 1,
            autoAlpha: dark ? 0 : 1,
            transformOrigin: '50% 50%',
            stagger: d ? 0.03 : 0,
            duration: d * 0.8,
          },
          dark ? 0 : d * 0.3,
        )
    },
    { scope: ref, dependencies: [theme] },
  )

  const nudge = () => {
    gsap.fromTo(
      ref.current!.querySelector('[data-icon]'),
      { scale: 0.85 },
      { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' },
    )
  }

  const id = 'theme-mask'
  return (
    <button
      ref={ref}
      type="button"
      className={styles.themeToggle}
      onClick={() => {
        nudge()
        onToggle()
      }}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <svg data-icon viewBox="0 0 24 24" width="20" height="20" aria-hidden>
        <mask id={id}>
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <circle data-mask cx="30" cy="-4" r="7" fill="black" />
        </mask>
        <circle data-disc cx="12" cy="12" r="5" fill="currentColor" mask={`url(#${id})`} />
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4
            const x1 = 12 + Math.cos(a) * 8.5
            const y1 = 12 + Math.sin(a) * 8.5
            const x2 = 12 + Math.cos(a) * 10.5
            const y2 = 12 + Math.sin(a) * 10.5
            return <line data-ray key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
          })}
        </g>
      </svg>
    </button>
  )
}

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import styles from './RollText.module.css'

type Props = {
  text: string
  className?: string
  /** stagger between characters, in seconds */
  stagger?: number
}

/**
 * Text that rolls up on hover: every character slides out upward while
 * an identical copy (drawn with text-shadow) slides in from below.
 *
 * The hover trigger is the closest ancestor with `data-roll`, so the whole
 * link/button area triggers the effect, not just the glyphs.
 */
export function RollText({ text, className, stagger = 0.014 }: Props) {
  const root = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = root.current!
      const trigger = (el.closest('[data-roll]') as HTMLElement | null) ?? el.parentElement!
      const chars = el.querySelectorAll<HTMLElement>('[data-char]')

      const enter = () =>
        gsap.to(chars, {
          yPercent: -100,
          duration: 0.5,
          ease: 'power3.inOut',
          stagger,
          overwrite: true,
        })
      const leave = () =>
        gsap.to(chars, {
          yPercent: 0,
          duration: 0.45,
          ease: 'power3.inOut',
          stagger: { each: stagger, from: 'end' },
          overwrite: true,
        })

      trigger.addEventListener('mouseenter', enter)
      trigger.addEventListener('mouseleave', leave)
      trigger.addEventListener('focus', enter)
      trigger.addEventListener('blur', leave)
      return () => {
        trigger.removeEventListener('mouseenter', enter)
        trigger.removeEventListener('mouseleave', leave)
        trigger.removeEventListener('focus', enter)
        trigger.removeEventListener('blur', leave)
      }
    },
    { scope: root, dependencies: [text] },
  )

  return (
    <span ref={root} className={`${styles.roll} ${className ?? ''}`} aria-label={text}>
      {Array.from(text).map((c, i) => (
        <span key={i} data-char className={styles.char} aria-hidden>
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  )
}

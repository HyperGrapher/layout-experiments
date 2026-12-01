import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { RollText } from './RollText'
import styles from './Navbar.module.css'

/** A mega-menu link: a soft box grows in behind it and the label rolls. */
export function MenuLink({ label, className }: { label: string; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { contextSafe } = useGSAP({ scope: ref })

  const enter = contextSafe(() => {
    gsap.to('[data-box]', {
      autoAlpha: 1,
      scaleX: 1,
      scaleY: 1,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: true,
    })
  })
  const leave = contextSafe(() => {
    gsap.to('[data-box]', {
      autoAlpha: 0,
      scaleX: 0.92,
      scaleY: 0.7,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: true,
    })
  })

  return (
    <a
      ref={ref}
      href="#"
      data-roll
      data-stagger
      className={`${styles.menuLink} ${className ?? ''}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
      onClick={(e) => e.preventDefault()}
    >
      <span data-box className={styles.menuLinkBox} />
      <RollText text={label} className={styles.menuLinkText} />
    </a>
  )
}

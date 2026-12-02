import { useRef } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

type Opts = {
  open: boolean
  root: RefObject<HTMLElement | null>
  panel: RefObject<HTMLElement | null>
  overlay?: RefObject<HTMLElement | null>
  /** where the panel comes from */
  from: { x?: string; y?: string }
  /** selector for children that stagger in after the panel */
  stagger?: string
}

/**
 * Shared open/close choreography for drawers and sheets:
 * overlay fades, panel slides with expo easing, children stagger in.
 * Also moves focus into the panel and back to the opener on close.
 */
export function useSheet({ open, root, panel, overlay, from, stagger }: Opts) {
  const opener = useRef<HTMLElement | null>(null)
  const first = useRef(true)

  useGSAP(
    () => {
      const r = root.current
      const p = panel.current
      if (!r || !p) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (first.current) {
        first.current = false
        gsap.set(r, { visibility: 'hidden' })
        gsap.set(p, { ...from })
        if (overlay?.current) gsap.set(overlay.current, { autoAlpha: 0 })
        if (!open) return
      }

      if (open) {
        opener.current = document.activeElement as HTMLElement | null
        gsap.set(r, { visibility: 'visible' })
        if (overlay?.current) gsap.to(overlay.current, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', overwrite: true })
        gsap.to(p, { x: 0, y: 0, duration: reduce ? 0 : 0.9, ease: 'expo.out', overwrite: true })
        if (stagger && !reduce) {
          gsap.fromTo(
            p.querySelectorAll(stagger),
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', stagger: 0.04, delay: 0.15, overwrite: true },
          )
        }
        window.setTimeout(() => {
          const target = p.querySelector<HTMLElement>('[data-autofocus]') ?? p
          target.focus({ preventScroll: true })
        }, 60)
      } else {
        if (overlay?.current) gsap.to(overlay.current, { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut', overwrite: true })
        gsap.to(p, {
          ...from,
          duration: reduce ? 0 : 0.6,
          ease: 'expo.inOut',
          overwrite: true,
          onComplete: () => {
            gsap.set(r, { visibility: 'hidden' })
          },
        })
        opener.current?.focus?.({ preventScroll: true })
        opener.current = null
      }
    },
    { dependencies: [open] },
  )
}

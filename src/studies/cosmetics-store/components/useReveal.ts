import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Scroll reveals for a page, driven by data attributes:
 *  - [data-reveal]       fades up (optional data-delay in seconds)
 *  - [data-reveal-img]   clip-path opens from the centre, inner <img> settles from 1.15 scale
 *  - [data-reveal-line]  hairline draws from the left
 * Respects prefers-reduced-motion.
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(scope)

        q('[data-reveal]').forEach((el: HTMLElement) => {
          gsap.from(el, {
            y: 36,
            autoAlpha: 0,
            duration: 1.2,
            ease: 'expo.out',
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          })
        })

        q('[data-reveal-img]').forEach((el: HTMLElement) => {
          const img = el.querySelector('img')
          const tl = gsap.timeline({
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
          tl.fromTo(
            el,
            { clipPath: 'inset(10% 6% 10% 6%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.out' },
          )
          if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0)
        })

        q('[data-reveal-line]').forEach((el: HTMLElement) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: 'left',
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 95%', once: true },
          })
        })
      })
      // images loading late can shift trigger positions
      const t = window.setTimeout(() => ScrollTrigger.refresh(), 400)
      return () => {
        window.clearTimeout(t)
        mm.revert()
      }
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  )
}

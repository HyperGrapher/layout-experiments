import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useStore } from '../cart'
import styles from './Overlays.module.css'

export function Toast() {
  const { toast } = useStore()
  const ref = useRef<HTMLDivElement>(null)
  const last = useRef('')
  if (toast) last.current = toast

  useGSAP(
    () => {
      gsap.to(ref.current, {
        y: toast ? 0 : 24,
        autoAlpha: toast ? 1 : 0,
        duration: toast ? 0.7 : 0.4,
        ease: toast ? 'expo.out' : 'power2.in',
      })
    },
    { dependencies: [toast] },
  )

  return (
    <div ref={ref} className={styles.toast} role="status" aria-live="polite">
      {toast ?? last.current}
    </div>
  )
}

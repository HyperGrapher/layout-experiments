import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { useStore } from '../cart'
import { categories } from '../data'
import { CloseIcon } from './Icons'
import { useSheet } from './useSheet'
import ui from '../ui.module.css'
import styles from './Overlays.module.css'

export function MobileMenu() {
  const { panel, openPanel } = useStore()
  const open = panel === 'menu'
  const root = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  useSheet({ open, root, panel: sheet, from: { x: '-100%' }, stagger: '[data-item]' })

  return (
    <div ref={root} className={styles.sheetRoot} aria-hidden={!open}>
      <nav ref={sheet} className={styles.menu} aria-label="Menu" tabIndex={-1}>
        <div className={styles.menuHead}>
          <span className={styles.menuLogo}>Aube</span>
          <button type="button" className={ui.iconBtn} onClick={() => openPanel(null)} aria-label="Close menu" data-autofocus>
            <CloseIcon />
          </button>
        </div>
        <ul className={styles.menuList}>
          <li data-item>
            <Link to="/cosmetics-store/shop" search={{}} className={styles.menuLink}>
              Shop all
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.key} data-item>
              <Link to="/cosmetics-store/shop" search={{ category: c.key }} className={styles.menuLink}>
                {c.label}
              </Link>
            </li>
          ))}
          <li data-item>
            <Link to="/cosmetics-store/about" className={styles.menuLink}>
              About
            </Link>
          </li>
        </ul>
        <div className={styles.menuFoot} data-item>
          <span>Complimentary shipping over €60</span>
          <span>Studio & refill bar · Rua das Flores 28, Lisbon</span>
        </div>
      </nav>
    </div>
  )
}

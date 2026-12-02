import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useStore } from '../cart'
import { categories } from '../data'
import ui from '../ui.module.css'
import styles from './Footer.module.css'

export function Footer() {
  const { notify } = useStore()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const dummy = (label: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    notify(`${label} isn’t part of this demo`)
  }

  return (
    <footer className={styles.footer}>
      <div className={`${ui.container} ${styles.top}`}>
        <div className={styles.news}>
          <h2 className={styles.newsTitle}>
            Letters from the lab, <em>once a month.</em>
          </h2>
          <p className={styles.newsText}>
            New formulas before anyone else, honest notes on ingredients, and 10% off your first order.
          </p>
          {done ? (
            <p className={styles.thanks}>Thank you. Your first letter is on its way.</p>
          ) : (
            <form
              className={styles.form}
              onSubmit={(e) => {
                e.preventDefault()
                if (/\S+@\S+\.\S+/.test(email)) setDone(true)
              }}
            >
              <label className={ui.srOnly} htmlFor="aube-email">
                Email address
              </label>
              <input
                id="aube-email"
                type="email"
                required
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
              />
              <button type="submit" className={styles.submit}>
                Subscribe <span className={ui.arrow}>→</span>
              </button>
            </form>
          )}
        </div>

        <div className={styles.cols}>
          <div className={styles.col}>
            <span className={ui.eyebrow}>Shop</span>
            <ul>
              {categories.map((c) => (
                <li key={c.key}>
                  <Link to="/cosmetics-store/shop" search={{ category: c.key }} className={ui.link}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <span className={ui.eyebrow}>Help</span>
            <ul>
              {['Shipping', 'Returns', 'Track an order', 'Contact', 'FAQ'].map((l) => (
                <li key={l}>
                  <a href="#" className={ui.link} onClick={dummy(l)}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <span className={ui.eyebrow}>Aube</span>
            <ul>
              <li>
                <Link to="/cosmetics-store/about" className={ui.link}>
                  About
                </Link>
              </li>
              {['Refill program', 'Stockists', 'Careers', 'Journal'].map((l) => (
                <li key={l}>
                  <a href="#" className={ui.link} onClick={dummy(l)}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <span className={ui.eyebrow}>Visit</span>
            <address className={styles.address}>
              Studio &amp; refill bar
              <br />
              Rua das Flores 28
              <br />
              1200-195 Lisbon
              <br />
              <span className={styles.hours}>Tue–Sat, 10–19</span>
            </address>
          </div>
        </div>
      </div>

      <div className={styles.wordmark} aria-hidden>
        Aube
      </div>

      <div className={`${ui.container} ${styles.bottom}`}>
        <span>© 2026 Aube Skin. A layout study, not a real shop.</span>
        <span className={styles.bottomLinks}>
          <a href="#" className={ui.link} onClick={dummy('Privacy')}>
            Privacy
          </a>
          <a href="#" className={ui.link} onClick={dummy('Terms')}>
            Terms
          </a>
          <span>EUR € · English</span>
        </span>
      </div>
    </footer>
  )
}

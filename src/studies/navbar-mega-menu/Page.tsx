import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import type { Theme } from './components/ThemeToggle'
import { Hero } from './components/Hero'
import styles from './page.module.css'

const STORAGE_KEY = 'study:navbar-mega-menu:theme'

function readTheme(): Theme {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'light' || v === 'dark') return v
  } catch {
    /* storage unavailable */
  }
  return 'dark'
}

export function NavbarMegaMenuPage() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  return (
    <div className={styles.page} data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
      <main>
        <Hero />
      </main>
    </div>
  )
}

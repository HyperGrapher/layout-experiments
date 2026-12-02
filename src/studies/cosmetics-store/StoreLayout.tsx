import { useEffect, useRef } from 'react'
import { Outlet, useRouterState } from '@tanstack/react-router'
import { StoreProvider, useStore } from './cart'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { CartDrawer } from './components/CartDrawer'
import { SearchSheet } from './components/SearchSheet'
import { MobileMenu } from './components/MobileMenu'
import { Toast } from './components/Toast'
import styles from './layout.module.css'

export function StoreLayout() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}

function Shell() {
  const { panel, openPanel } = useStore()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const first = useRef(true)

  // close any open panel on navigation
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    openPanel(null)
  }, [pathname, openPanel])

  // lock page scroll while a panel is open, without layout jump
  useEffect(() => {
    const html = document.documentElement
    if (!panel) return
    const gap = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    html.style.paddingRight = `${gap}px`
    return () => {
      html.style.overflow = ''
      html.style.paddingRight = ''
    }
  }, [panel])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') openPanel(null)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !isTyping(e))) {
        e.preventDefault()
        openPanel('search')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openPanel])

  return (
    <div className={styles.store}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <Header />
      <main id="main" className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchSheet />
      <MobileMenu />
      <Toast />
    </div>
  )
}

function isTyping(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null
  return !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
}

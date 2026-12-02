import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { getProduct } from './data'
import type { Product, Size } from './data'

type StoredLine = { slug: string; size: string; qty: number }
export type CartLine = StoredLine & { product: Product; sizeInfo: Size; total: number }

type Panel = 'cart' | 'search' | 'menu' | null

type StoreCtx = {
  lines: CartLine[]
  count: number
  subtotal: number
  add: (slug: string, size: string, qty?: number) => void
  setQty: (slug: string, size: string, qty: number) => void
  remove: (slug: string, size: string) => void
  panel: Panel
  openPanel: (p: Panel) => void
  toast: string | null
  notify: (msg: string) => void
}

const Ctx = createContext<StoreCtx | null>(null)
const KEY = 'study:cosmetics-store:cart'

function load(): StoredLine[] {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? (JSON.parse(raw) as StoredLine[]) : []
    return Array.isArray(parsed) ? parsed.filter((l) => getProduct(l.slug)) : []
  } catch {
    return []
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<StoredLine[]>(load)
  const [panel, setPanel] = useState<Panel>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(stored))
    } catch {
      /* storage unavailable */
    }
  }, [stored])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(t)
  }, [toast])

  const add = useCallback((slug: string, size: string, qty = 1) => {
    setStored((prev) => {
      const hit = prev.find((l) => l.slug === slug && l.size === size)
      if (hit) return prev.map((l) => (l === hit ? { ...l, qty: Math.min(l.qty + qty, 9) } : l))
      return [...prev, { slug, size, qty }]
    })
  }, [])

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setStored((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.slug === slug && l.size === size))
        : prev.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.min(qty, 9) } : l)),
    )
  }, [])

  const remove = useCallback((slug: string, size: string) => {
    setStored((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)))
  }, [])

  const value = useMemo<StoreCtx>(() => {
    const lines: CartLine[] = stored.flatMap((l) => {
      const product = getProduct(l.slug)
      if (!product) return []
      const sizeInfo = product.sizes.find((s) => s.label === l.size) ?? product.sizes[0]
      return [{ ...l, product, sizeInfo, total: sizeInfo.price * l.qty }]
    })
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.total, 0),
      add,
      setQty,
      remove,
      panel,
      openPanel: setPanel,
      toast,
      notify: setToast,
    }
  }, [stored, panel, toast, add, setQty, remove])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore must be used inside <StoreProvider>')
  return v
}

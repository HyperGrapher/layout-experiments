import { useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useStore } from '../cart'
import { FREE_SHIPPING, formatPrice, products } from '../data'
import { CartLineItem, ShippingMeter } from '../components/CartLineItem'
import { ProductCard } from '../components/ProductCard'
import { useReveal } from '../components/useReveal'
import ui from '../ui.module.css'
import styles from './Cart.module.css'

const SHIPPING = 4.9

export function CartPage() {
  const root = useRef<HTMLDivElement>(null)
  const { lines, count, subtotal, notify } = useStore()
  const [code, setCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [codeMsg, setCodeMsg] = useState<string | null>(null)
  useReveal(root, [lines.length === 0])

  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING
  const off = Math.round(subtotal * discount * 100) / 100
  const total = subtotal - off + shipping
  const suggestions = products.filter((p) => !lines.some((l) => l.slug === p.slug)).slice(0, 4)

  return (
    <div ref={root} className={ui.container}>
      <header className={styles.head}>
        <h1 className={ui.h1} data-reveal>
          Your bag{count > 0 && <sup className={styles.sup}>{count}</sup>}
        </h1>
      </header>

      {lines.length === 0 ? (
        <section className={styles.empty}>
          <p className={styles.emptyText} data-reveal>
            Nothing here yet. Most people start with a serum and a moisturiser.
          </p>
          <Link to="/cosmetics-store/shop" search={{}} className={`${ui.btn} ${ui.btnSolid}`} data-reveal>
            Shop all products
          </Link>
        </section>
      ) : (
        <div className={styles.layout}>
          <section aria-label="Items">
            <div className={styles.meter} data-reveal>
              <ShippingMeter subtotal={subtotal} threshold={FREE_SHIPPING} />
            </div>
            <ul className={styles.lines}>
              {lines.map((l) => (
                <CartLineItem key={`${l.slug}-${l.size}`} line={l} large />
              ))}
            </ul>
            <Link to="/cosmetics-store/shop" search={{}} className={`${ui.link} ${styles.continue}`}>
              ← Continue shopping
            </Link>
          </section>

          <aside className={styles.summary} data-reveal>
            <h2 className={styles.summaryTitle}>Summary</h2>
            <dl className={styles.rows}>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              {off > 0 && (
                <div>
                  <dt>Discount · WELCOME10</dt>
                  <dd>−{formatPrice(off)}</dd>
                </div>
              )}
              <div>
                <dt>Shipping</dt>
                <dd>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</dd>
              </div>
              <div>
                <dt>Samples</dt>
                <dd>2 included</dd>
              </div>
            </dl>

            <form
              className={styles.code}
              onSubmit={(e) => {
                e.preventDefault()
                if (code.trim().toUpperCase() === 'WELCOME10') {
                  setDiscount(0.1)
                  setCodeMsg('10% off applied.')
                } else {
                  setCodeMsg('That code isn’t valid. Try WELCOME10.')
                }
              }}
            >
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Promo code"
                aria-label="Promo code"
              />
              <button type="submit">Apply</button>
            </form>
            {codeMsg && <p className={styles.codeMsg}>{codeMsg}</p>}

            <div className={styles.totalRow}>
              <span>Total</span>
              <span className={styles.total}>{formatPrice(total)}</span>
            </div>
            <p className={styles.fine}>Including VAT</p>
            <button
              type="button"
              className={`${ui.btn} ${ui.btnSolid} ${ui.btnBlock}`}
              onClick={() => notify('Checkout isn’t part of this demo')}
            >
              Checkout <span className={ui.arrow}>→</span>
            </button>
            <ul className={styles.assure}>
              <li>Secure checkout</li>
              <li>Free returns within 30 days</li>
              <li>Ships from Lisbon in 24h</li>
            </ul>
          </aside>
        </div>
      )}

      <section className={styles.more}>
        <h2 className={ui.h2} data-reveal>
          You might <em>also like.</em>
        </h2>
        <div className={styles.moreGrid}>
          {suggestions.map((p, i) => (
            <ProductCard key={p.slug} product={p} delay={i * 0.07} />
          ))}
        </div>
      </section>
    </div>
  )
}

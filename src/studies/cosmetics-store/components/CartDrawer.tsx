import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { useStore } from '../cart'
import { FREE_SHIPPING, formatPrice, getProduct, priceFrom } from '../data'
import { CartLineItem, ShippingMeter } from './CartLineItem'
import { CloseIcon } from './Icons'
import { useSheet } from './useSheet'
import ui from '../ui.module.css'
import styles from './Overlays.module.css'

const UPSELLS = ['barrier-cream', 'niacinamide-10-serum', 'mineral-spf-50', 'lip-cuticle-balm']

export function CartDrawer() {
  const { panel, openPanel, lines, count, subtotal, add, notify } = useStore()
  const open = panel === 'cart'
  const root = useRef<HTMLDivElement>(null)
  const drawer = useRef<HTMLDivElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  useSheet({ open, root, panel: drawer, overlay, from: { x: '100%' }, stagger: '[data-item]' })

  const inCart = new Set(lines.map((l) => l.slug))
  const upsell = UPSELLS.map((s) => getProduct(s)!).find((p) => !inCart.has(p.slug))

  return (
    <div ref={root} className={styles.sheetRoot} aria-hidden={!open}>
      <div ref={overlay} className={styles.overlay} onClick={() => openPanel(null)} />
      <aside
        ref={drawer}
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        tabIndex={-1}
      >
        <div className={styles.drawerHead}>
          <h2 className={styles.drawerTitle}>
            Your bag <span className={styles.drawerCount}>{count}</span>
          </h2>
          <button type="button" className={ui.iconBtn} onClick={() => openPanel(null)} aria-label="Close bag">
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle} data-item>
              Your bag is empty.
            </p>
            <p className={styles.emptyText} data-item>
              Not sure where to start? Most people begin with one serum and one moisturiser.
            </p>
            <Link to="/cosmetics-store/shop" className={`${ui.btn} ${ui.btnSolid}`} data-item data-autofocus>
              Shop all products
            </Link>
          </div>
        ) : (
          <>
            <div className={styles.drawerMeter} data-item>
              <ShippingMeter subtotal={subtotal} threshold={FREE_SHIPPING} />
            </div>
            <ul className={styles.lines}>
              {lines.map((l) => (
                <CartLineItem key={`${l.slug}-${l.size}`} line={l} />
              ))}
            </ul>

            {upsell && (
              <div className={styles.upsell} data-item>
                <span className={ui.eyebrow}>Completes the ritual</span>
                <div className={styles.upsellRow}>
                  <img src={upsell.images[1]} alt="" className={styles.upsellImg} />
                  <div className={styles.upsellBody}>
                    <span>{upsell.name}</span>
                    <span className={styles.lineMeta}>{formatPrice(priceFrom(upsell))}</span>
                  </div>
                  <button
                    type="button"
                    className={`${ui.btn} ${styles.upsellBtn}`}
                    onClick={() => add(upsell.slug, upsell.sizes[0].label)}
                  >
                    Add
                  </button>
                </div>
              </div>
            )}

            <div className={styles.drawerFoot}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span className={styles.total}>{formatPrice(subtotal)}</span>
              </div>
              <p className={styles.fine}>Taxes included. Shipping calculated at checkout.</p>
              <button
                type="button"
                className={`${ui.btn} ${ui.btnSolid} ${ui.btnBlock}`}
                onClick={() => notify('Checkout isn’t part of this demo')}
                data-autofocus
              >
                Checkout <span className={ui.arrow}>→</span>
              </button>
              <Link to="/cosmetics-store/cart" className={`${ui.link} ${styles.viewBag}`}>
                View full bag
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

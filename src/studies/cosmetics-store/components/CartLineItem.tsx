import { Link } from '@tanstack/react-router'
import { useStore } from '../cart'
import type { CartLine } from '../cart'
import { formatPrice } from '../data'
import ui from '../ui.module.css'
import styles from './Overlays.module.css'

export function CartLineItem({ line, large = false }: { line: CartLine; large?: boolean }) {
  const { setQty, remove } = useStore()
  const { product, size, qty, total } = line
  return (
    <li className={styles.line} data-large={large} data-item>
      <Link
        to="/cosmetics-store/product/$slug"
        params={{ slug: product.slug }}
        className={styles.lineImg}
      >
        <img src={product.images[0]} alt="" />
      </Link>
      <div className={styles.lineBody}>
        <div className={styles.lineTop}>
          <Link to="/cosmetics-store/product/$slug" params={{ slug: product.slug }} className={styles.lineName}>
            {product.name}
          </Link>
          <span className={styles.linePrice}>{formatPrice(total)}</span>
        </div>
        <span className={styles.lineMeta}>
          {size}
          {qty > 1 && ` · ${formatPrice(line.sizeInfo.price)} each`}
        </span>
        <div className={styles.lineBottom}>
          <div className={`${ui.stepper} ${ui.stepperSm}`}>
            <button
              type="button"
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={() => setQty(product.slug, size, qty - 1)}
            >
              −
            </button>
            <output aria-live="polite">{qty}</output>
            <button
              type="button"
              aria-label={`Increase quantity of ${product.name}`}
              disabled={qty >= 9}
              onClick={() => setQty(product.slug, size, qty + 1)}
            >
              +
            </button>
          </div>
          <button type="button" className={`${ui.link} ${styles.remove}`} onClick={() => remove(product.slug, size)}>
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}

export function ShippingMeter({ subtotal, threshold }: { subtotal: number; threshold: number }) {
  const left = threshold - subtotal
  const pct = Math.min(1, subtotal / threshold)
  return (
    <div className={ui.meter}>
      <span>
        {left > 0 ? (
          <>
            You’re <strong className={styles.strong}>{formatPrice(left)}</strong> away from complimentary shipping
          </>
        ) : (
          <>Complimentary shipping unlocked. Two samples are on us, too.</>
        )}
      </span>
      <span className={ui.meterTrack}>
        <span className={ui.meterFill} style={{ transform: `scaleX(${pct})` }} />
      </span>
    </div>
  )
}

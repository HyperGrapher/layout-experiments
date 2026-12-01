import { Link } from '@tanstack/react-router'
import { studies } from '../registry'
import styles from './home.module.css'

export function HomePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Layout experiments</p>
        <h1 className={styles.title}>Page layouts, component styles and animation studies.</h1>
        <p className={styles.lead}>
          Each study lives on its own route with its own scoped styles, so nothing here leaks into
          anything else.
        </p>
      </header>

      <ol className={styles.list}>
        {studies.map((s, i) => (
          <li key={s.path}>
            <Link to={s.path} className={styles.card}>
              <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.thumb}>
                <img src={s.cover} alt="" />
              </span>
              <span className={styles.body}>
                <span className={styles.cardTitle}>{s.title}</span>
                <span className={styles.desc}>{s.description}</span>
                <span className={styles.tags}>
                  {s.tags.map((t) => (
                    <span key={t} className={styles.tag}>
                      {t}
                    </span>
                  ))}
                </span>
              </span>
              <span className={styles.arrow} aria-hidden>
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

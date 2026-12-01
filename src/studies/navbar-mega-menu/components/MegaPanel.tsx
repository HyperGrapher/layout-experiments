import { forwardRef } from 'react'
import type { MenuPanel } from '../menuData'
import { MenuLink } from './MenuLink'
import { RollText } from './RollText'
import styles from './Navbar.module.css'

type Props = { panel: MenuPanel; id: string; labelledBy: string }

export const MegaPanel = forwardRef<HTMLDivElement, Props>(function MegaPanel(
  { panel, id, labelledBy },
  ref,
) {
  return (
    <div ref={ref} id={id} role="region" aria-labelledby={labelledBy} className={styles.pane}>
      <div className={styles.paneIntro}>
        <h3 data-stagger className={styles.paneTitle}>
          {panel.intro.title}
        </h3>
        <p data-stagger className={styles.paneText}>
          {panel.intro.text}
        </p>
        <a
          href="#"
          data-roll
          data-stagger
          className={styles.paneCta}
          onClick={(e) => e.preventDefault()}
        >
          <RollText text={panel.intro.cta} />
          <span className={styles.paneCtaArrow} aria-hidden>
            →
          </span>
        </a>
      </div>

      <div className={styles.paneBlocks}>
        {panel.blocks.map((block) => (
          <div key={block.heading} className={styles.block} data-kind={block.kind}>
            <p data-stagger className={styles.blockHeading}>
              {block.heading}
            </p>

            {block.kind === 'links' && (
              <ul className={styles.linkList}>
                {block.links.map((l) => (
                  <li key={l}>
                    <MenuLink label={l} />
                  </li>
                ))}
              </ul>
            )}

            {block.kind === 'cards' && (
              <ul className={styles.cardGrid}>
                {block.cards.map((c) => (
                  <li key={c.title}>
                    <a
                      href="#"
                      data-roll
                      data-stagger
                      className={styles.serviceCard}
                      onClick={(e) => e.preventDefault()}
                    >
                      <RollText text={c.title} className={styles.serviceTitle} />
                      <span className={styles.serviceText}>{c.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {block.kind === 'articles' && (
              <ul className={styles.articleList}>
                {block.articles.map((a) => (
                  <li key={a.title}>
                    <a
                      href="#"
                      data-roll
                      data-stagger
                      className={styles.article}
                      onClick={(e) => e.preventDefault()}
                    >
                      <span className={styles.articleImg}>
                        <img src={a.image} alt="" loading="lazy" />
                      </span>
                      <span className={styles.articleMeta}>{a.meta}</span>
                      <span className={styles.articleTitle}>{a.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {panel.feature && (
        <a
          href="#"
          data-stagger
          className={styles.feature}
          onClick={(e) => e.preventDefault()}
        >
          <span className={styles.featureImg}>
            <img src={panel.feature.image} alt="" loading="lazy" />
          </span>
          <span className={styles.featureLabel}>{panel.feature.label}</span>
          <span className={styles.featureTitle}>{panel.feature.title}</span>
        </a>
      )}
    </div>
  )
})

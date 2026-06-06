import { type MouseEvent, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { type SectionId, sections } from '../sections'
import styles from './Navbar.module.css'

type Props = {
  active: SectionId
  onNavigate: (id: SectionId) => void
}

export function Navbar({ active, onNavigate }: Props) {
  const [open, setOpen] = useState(false)

  const handleClick = (id: SectionId, e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) e.preventDefault()
    onNavigate(id)
    setOpen(false)
  }

  return (
    <div className="navWrap">
      <div className="container">
        <div className="nav">
          <a
            className="brand"
            href="#home"
            aria-label={`${portfolio.name} home`}
            onClick={(e) => handleClick('home', e)}
          >
            <span className="brandMark" aria-hidden="true" />
            <span>{portfolio.name}</span>
          </a>

          <button
            type="button"
            className={styles.menuButton}
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.menuIcon} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <nav className={styles.links} aria-label="Primary">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`navLink ${s.id === active ? 'navLinkActive' : ''}`}
                aria-current={s.id === active ? 'page' : undefined}
                onClick={(e) => handleClick(s.id, e)}
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Mobile menu overlay */}
        <div className={`${styles.overlay} ${open ? styles.overlayOpen : ''}`}>
          <nav className={styles.overlayNav} aria-label="Mobile">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`${styles.overlayLink} ${s.id === active ? styles.overlayLinkActive : ''}`}
                aria-current={s.id === active ? 'page' : undefined}
                onClick={(e) => handleClick(s.id, e)}
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}


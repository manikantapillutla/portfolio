import { type ReactNode, type RefObject } from 'react'
import { useReveal } from '../hooks/useReveal'
import styles from './Section.module.css'

type Props = {
  id: string
  title: string
  hint?: string
  children: ReactNode
}

export function Section({ id, title, hint, children }: Props) {
  const ref = useReveal()

  return (
    <section id={id} className={styles.section}>
      <div className="container">
        <div ref={ref as unknown as RefObject<HTMLDivElement>} className={styles.inner}>
          <header className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            {hint ? <p className={styles.hint}>{hint}</p> : null}
          </header>
          {children}
        </div>
      </div>
    </section>
  )
}


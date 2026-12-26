import type { ReactNode } from 'react'

export function Section({ id, title, hint, children }: { id: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="container section" id={id} aria-labelledby={id + '-heading'}>
      <div className="section-heading">
        <h2 id={id + '-heading'}>{title}</h2>
        {hint && <p>{hint}</p>}
      </div>
      {children}
    </section>
  )
}

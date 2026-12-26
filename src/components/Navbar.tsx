import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { sections } from '../sections'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const update = () => {
      const at = window.scrollY + 150
      let selected = 'home'
      for (const link of sections) {
        const el = document.getElementById(link.id)
        if (el && el.offsetTop <= at) selected = link.id
      }
      setActive(selected)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    if (!open) return
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])
  return (
    <header className="site-header">
      <div className="container nav">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label={portfolio.name + ' home'}>
          <span className="brand-mark" aria-hidden="true">MP<span>.</span></span>
          <span>{portfolio.name}</span>
        </a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(v => !v)}>{open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span></button>
        <nav className={'nav-links' + (open ? ' is-open' : '')} id="primary-navigation" aria-label="Primary navigation">
          {sections.map(link => <a key={link.id} href={'#' + link.id} aria-current={active === link.id ? 'location' : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a className="button button-small button-outline" href="#resume" onClick={() => setOpen(false)}>Resume</a>
        </nav>
      </div>
    </header>
  )
}

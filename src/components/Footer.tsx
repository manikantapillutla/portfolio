import { portfolio } from '../data/portfolio'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="container footer">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
        <span>
          © {year} {portfolio.name}
        </span>
        <span>
          <a href="#home">Back to top</a>
        </span>
      </div>
    </footer>
  )
}


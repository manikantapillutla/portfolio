import { portfolio } from '../data/portfolio'

export function Footer() {
  return <footer className="container footer"><span>© {new Date().getFullYear()} {portfolio.name}</span><a href="#home">Back to top ↑</a></footer>
}

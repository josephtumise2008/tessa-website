import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EMAIL, socials } from '../data.js'

function Feather() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#f2c46d" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M20 4C11 4 6 10 5 19" />
      <path d="M20 4c0 7-5 12-11 13" />
      <path d="M9 11l4 1M7.5 14.5l3.5.5" />
    </svg>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <div className="anniv">Celebrating one year of The Angel Feather ✦ <Link to="/#books">Order a copy</Link></div>
      <nav className="wrap nav" aria-label="Main">
        <Link to="/" className="brand"><Feather /><span className="serif">Evangelos Press</span></Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>Menu</button>
        <div className={'links' + (open ? ' open' : '')} id="links" onClick={close}>
          <Link to="/#books">The Books</Link>
          <Link to="/story">The True Story</Link>
          <Link to="/#author">Meet Tessa</Link>
          <Link to="/#reviews">Reviews</Link>
          <Link to="/#media">Media</Link>
          <Link to="/#contact">Contact</Link>
          <Link to="/#books" className="btn btn-gold">Order now</Link>
        </div>
      </nav>
    </>
  )
}

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap foot">
        <div>
          <div className="serif" style={{ fontSize: 26, fontWeight: 700, color: '#f6efe2' }}>Evangelos Press</div>
          <p style={{ fontSize: 15, lineHeight: 1.6, margin: '10px 0 0' }}>Stories that spark imagination, nurture faith and celebrate family.</p>
        </div>
        <div>
          <div className="h">Contact</div>
          <a href={`mailto:${EMAIL}`} style={{ fontSize: 15 }}>{EMAIL}</a>
          <p style={{ fontSize: 15, margin: '8px 0 0' }}>Readings, book signings and church or school visits welcome.</p>
        </div>
        <div>
          <div className="h">Follow Tessa</div>
          <div className="col">
            {socials.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>)}
          </div>
        </div>
        <div>
          <div className="h">Explore</div>
          <div className="col">
            <Link to="/story">The true story</Link>
            <Link to="/story#angels">About guardian angels</Link>
            <Link to="/#books">Order</Link>
          </div>
        </div>
      </div>
      <div className="wrap copy">© {new Date().getFullYear()} Tessa Dunn · Evangelos Press. All rights reserved.</div>
    </footer>
  )
}

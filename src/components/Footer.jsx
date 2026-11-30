import { Link } from 'react-router-dom'
import { INSTAGRAM, TIKTOK } from '../data/social.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <p className="site-footer__name">Philip Owusu</p>
          <p className="site-footer__tag">Realtor &middot; Northern Virginia</p>
          <div className="site-footer__social">
            <a href={INSTAGRAM.url} target="_blank" rel="noreferrer">
              <span>Instagram</span>{INSTAGRAM.handle}
            </a>
            <a href={TIKTOK.url} target="_blank" rel="noreferrer">
              <span>TikTok</span>{TIKTOK.handle}
            </a>
          </div>
        </div>

        <div className="site-footer__col">
          <p className="eyebrow">Explore</p>
          <Link to="/properties">Properties</Link>
          <Link to="/explore-va">Explore VA</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="site-footer__col">
          <p className="eyebrow">Get started</p>
          <Link to="/contact">Work With Philip</Link>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>&copy; {year} Philip Owusu, Realtor. All rights reserved.</p>
      </div>
    </footer>
  )
}

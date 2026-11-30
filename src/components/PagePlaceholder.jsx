import { Link } from 'react-router-dom'
import './PagePlaceholder.css'

export default function PagePlaceholder({ eyebrow, title, phase }) {
  return (
    <section className="page-placeholder">
      <div className="container page-placeholder__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-placeholder__note">
          This page is scaffolded and routed &mdash; full layout is next up in {phase}.
        </p>
        <Link to="/contact" className="text-link">Get in touch &rarr;</Link>
      </div>
    </section>
  )
}

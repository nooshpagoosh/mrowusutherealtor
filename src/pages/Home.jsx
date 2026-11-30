import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">Northern Virginia real estate</p>
          <h1 className="hero__headline">Find more<br />than a home.</h1>
          <p className="hero__sub">
            Strategic representation for buyers and sellers throughout Northern Virginia.
          </p>
          <div className="hero__actions">
            <Link to="/properties" className="btn btn-gold">Explore Properties</Link>
            <Link to="/contact" className="btn btn-outline-light">Work With Philip</Link>
          </div>
        </div>
        <div className="hero__photo">
          <img src="/philip-owusu.jpg" alt="Philip Owusu, Realtor" />
        </div>
      </div>
    </section>
  )
}

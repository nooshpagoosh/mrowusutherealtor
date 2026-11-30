import { Link } from 'react-router-dom'
import { INSTAGRAM, TIKTOK } from '../data/social.js'
import './About.css'

export default function About() {
  return (
    <>
      <section className="about">
        <div className="container about__grid">
          <div className="about__photo">
            <img src="/philip-owusu.jpg" alt="Philip Owusu, Realtor" />
          </div>
          <div className="about__copy">
            <p className="eyebrow">About me</p>
            <h1>Philip Owusu</h1>
            <p className="about__role">Realtor&reg; &middot; Northern Virginia</p>
            <p>
              Born in Arlington, Virginia and raised in Brazil, Angola, and Ghana, I spent my first 18 years
              attending international schools bringing a unique global perspective to the local real estate
              market. My passion for real estate is deeply rooted in a lifelong love for architecture and
              interior design&mdash;transforming spaces into places people are proud to call home.
            </p>
            <p>
              With several years of professional experience in financial services, marketing, and customer
              engagement, I combine data-driven insights with genuine care to help individuals and families
              make informed decisions about one of the most meaningful investments of their lives. Whether
              you&rsquo;re a first-time buyer, looking to upgrade, or exploring investment opportunities,
              I&rsquo;m committed to helping you and our community find the perfect fit. My goal is simple: to
              make the home buying and selling process as smooth, strategic, and satisfying as
              possible&mdash;always with your best interests at heart.
            </p>
            <p>
              Outside of real estate, I&rsquo;m an avid traveler who thrives on exploring new cultures and
              countries. I also enjoy playing and watching soccer, discovering new restaurants, and curating
              personalized experiences for friends and clients alike. Whether it&rsquo;s a dream home or the
              perfect dinner spot, I&rsquo;m here to help you find it.
            </p>
            <p className="about__social">
              Follow along on{' '}
              <a href={INSTAGRAM.url} target="_blank" rel="noreferrer">Instagram</a> and{' '}
              <a href={TIKTOK.url} target="_blank" rel="noreferrer">TikTok</a>{' '}
              at <strong>{INSTAGRAM.handle}</strong>
            </p>
            <div className="about__actions">
              <Link to="/contact" className="btn btn-gold">Contact Philip</Link>
              <Link to="/properties" className="text-link">View properties &rarr;</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

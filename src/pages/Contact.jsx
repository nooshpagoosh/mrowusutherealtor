import { useState } from 'react'
import { AREAS, HOME_TYPES } from '../data/listings.js'
import { supabase } from '../lib/supabase.js'

// Used only if the database is not connected: the form then opens an email instead.
const PHILIP_EMAIL = 'your-email@example.com'

const css = `
.contact-page { background: var(--navy); color: var(--white); padding: 96px 0 120px; }
.contact-page__inner { display: grid; grid-template-columns: 1fr 1.2fr; gap: 72px; align-items: start; }
.contact-page__eyebrow { font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold-light); margin: 0 0 18px; }
.contact-page__title { font-family: var(--font-display); font-weight: 600; font-size: clamp(2.4rem, 5vw, 3.6rem); line-height: 1.05; letter-spacing: -0.02em; margin: 0 0 22px; }
.contact-page__lead { color: rgba(255, 255, 255, 0.75); font-size: 1.05rem; line-height: 1.6; max-width: 420px; margin: 0; }
.contact-form { display: grid; gap: 22px; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border-on-dark); padding: 40px; }
.contact-form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.contact-form label, .contact-form legend { display: grid; gap: 8px; font-size: 0.68rem; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(255, 255, 255, 0.6); }
.contact-form input, .contact-form textarea, .contact-form select {
  font: inherit; font-size: 1rem; letter-spacing: 0; text-transform: none; color: var(--white);
  background: transparent; border: 0; border-bottom: 1px solid var(--border-on-dark); padding: 10px 0; outline: none; border-radius: 0;
  transition: border-color 0.2s var(--ease);
}
.contact-form select { appearance: none; -webkit-appearance: none; cursor: pointer; padding-right: 20px;
  background-image: linear-gradient(45deg, transparent 50%, var(--gold) 50%), linear-gradient(135deg, var(--gold) 50%, transparent 50%);
  background-position: calc(100% - 8px) 55%, calc(100% - 3px) 55%; background-size: 5px 5px; background-repeat: no-repeat; }
.contact-form select option { color: var(--charcoal); }
.contact-form__buy { display: grid; gap: 22px; padding: 24px; border: 1px solid var(--border-on-dark); }
.contact-form__buy-title { margin: 0; font-size: 0.72rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold-light); }
.contact-form textarea { resize: vertical; min-height: 120px; }
.contact-form input:focus, .contact-form textarea:focus, .contact-form select:focus { border-bottom-color: var(--gold); }
.contact-form fieldset { border: 0; padding: 0; margin: 0; }
.contact-form legend { margin-bottom: 12px; padding: 0; }
.contact-form__choices { display: flex; gap: 10px; flex-wrap: wrap; }
.contact-form__choice {
  display: inline-flex !important; align-items: center; cursor: pointer;
  border: 1px solid var(--border-on-dark); padding: 11px 22px;
  font-size: 0.9rem !important; letter-spacing: 0.02em !important; text-transform: none !important; color: var(--white) !important;
  transition: background 0.2s var(--ease), border-color 0.2s var(--ease), color 0.2s var(--ease);
}
.contact-form__choice:hover { border-color: var(--gold); }
.contact-form__choice.is-on { background: var(--gold); border-color: var(--gold); color: var(--navy) !important; }
.contact-form__choice input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.contact-form__submit { justify-self: start; margin-top: 6px; cursor: pointer; border: 0; }
.contact-form__thanks { color: var(--gold-light); margin: 0; }
@media (max-width: 900px) {
  .contact-page { padding: 64px 0 80px; }
  .contact-page__inner { grid-template-columns: 1fr; gap: 40px; }
  .contact-form { padding: 28px 22px; }
}
@media (max-width: 520px) { .contact-form__row { grid-template-columns: 1fr; } }
`

export default function Contact() {
  const [form, setForm] = useState({ first: '', last: '', email: '', phone: '', interest: '', type: '', area: '', budget: '', beds: '', info: '' })
  const [sent, setSent] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const sendByEmail = () => {
    const subject = encodeURIComponent(`New inquiry: ${form.first} ${form.last} (${form.interest})`)
    const body = encodeURIComponent(
      `First name: ${form.first}\nLast name: ${form.last}\nEmail: ${form.email}\nPhone: ${form.phone}\n` +
      `Interested in: ${form.interest}\n` +
      (form.interest === 'Buy'
        ? `Home type: ${form.type || 'Any'}\nArea: ${form.area || 'Any'}\nPrice range: ${form.budget || 'Not sure'}\nBedrooms: ${form.beds || 'Any'}\n`
        : '') +
      `\nAdditional information:\n${form.info}`,
    )
    window.location.href = `mailto:${PHILIP_EMAIL}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!supabase) {
      sendByEmail()
      setSent('email')
      return
    }
    setBusy(true)
    const buy = form.interest === 'Buy'
    const { error: err } = await supabase.from('leads').insert({
      first_name: form.first,
      last_name: form.last,
      email: form.email,
      phone: form.phone || null,
      interest: form.interest,
      home_type: buy ? form.type || null : null,
      area: buy ? form.area || null : null,
      budget: buy ? form.budget || null : null,
      beds: buy ? form.beds || null : null,
      message: form.info || null,
      source_page: window.location.pathname,
    })
    setBusy(false)
    if (err) {
      setError('Sorry, something went wrong. Please try again, or message me on Instagram.')
      return
    }
    setSent('saved')
    setForm({ first: '', last: '', email: '', phone: '', interest: '', type: '', area: '', budget: '', beds: '', info: '' })
  }

  return (
    <section className="contact-page">
      <style>{css}</style>
      <div className="container contact-page__inner">
        <div>
          <p className="contact-page__eyebrow">Contact</p>
          <h1 className="contact-page__title">Let’s talk.</h1>
          <p className="contact-page__lead">
            Whether you’re looking to buy, sell, or rent, share a few details and I’ll get back to you personally.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__row">
            <label>
              First name
              <input required value={form.first} onChange={set('first')} autoComplete="given-name" />
            </label>
            <label>
              Last name
              <input required value={form.last} onChange={set('last')} autoComplete="family-name" />
            </label>
          </div>
          <div className="contact-form__row">
            <label>
              Email
              <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
            </label>
            <label>
              Phone number
              <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
            </label>
          </div>

          <fieldset>
            <legend>What are you interested in?</legend>
            <div className="contact-form__choices">
              {['Buy', 'Sell', 'Rent'].map((option) => (
                <label key={option} className={`contact-form__choice ${form.interest === option ? 'is-on' : ''}`}>
                  <input
                    type="radio"
                    name="interest"
                    value={option}
                    required
                    checked={form.interest === option}
                    onChange={set('interest')}
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          {form.interest === 'Buy' && (
            <div className="contact-form__buy">
              <p className="contact-form__buy-title">What are you looking to buy?</p>
              <div className="contact-form__row">
                <label>
                  Home type
                  <select value={form.type} onChange={set('type')}>
                    <option value="">Any</option>
                    {HOME_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
                <label>
                  Preferred area
                  <select value={form.area} onChange={set('area')}>
                    <option value="">Any</option>
                    {AREAS.map((a) => <option key={a}>{a}</option>)}
                  </select>
                </label>
              </div>
              <div className="contact-form__row">
                <label>
                  Price range
                  <select value={form.budget} onChange={set('budget')}>
                    <option value="">Not sure yet</option>
                    {['Under $500K', '$500K to $750K', '$750K to $1M', '$1M to $1.5M', '$1.5M to $2.5M', '$2.5M+'].map((b) => <option key={b}>{b}</option>)}
                  </select>
                </label>
                <label>
                  Bedrooms
                  <select value={form.beds} onChange={set('beds')}>
                    <option value="">Any</option>
                    {['1+', '2+', '3+', '4+', '5+'].map((b) => <option key={b}>{b}</option>)}
                  </select>
                </label>
              </div>
            </div>
          )}

          <label>
            Additional information
            <textarea
              rows="5"
              value={form.info}
              onChange={set('info')}
              placeholder="Areas you like, budget, timing, anything else…"
            />
          </label>

          <button type="submit" className="btn btn-gold contact-form__submit" disabled={busy}>{busy ? 'Sending…' : 'Send'}</button>
          {sent === 'saved' && <p className="contact-form__thanks">Thank you! Your message is on its way. I&rsquo;ll get back to you personally, usually within a day.</p>}
          {sent === 'email' && <p className="contact-form__thanks">Thank you! Your email app should open with your message ready to send.</p>}
          {error && <p className="contact-form__thanks">{error}</p>}
        </form>
      </div>
    </section>
  )
}

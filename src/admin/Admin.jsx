import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import Listings from './Listings.jsx'
import Leads from './Leads.jsx'
import './Admin.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const signIn = async (e) => {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (error) setMsg('That email and password did not match. Try again.')
  }

  const forgot = async () => {
    if (!email) return setMsg('Type your email first, then press "Forgot password".')
    await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/admin` })
    setMsg('If that email has an account, a reset link is on its way.')
  }

  return (
    <div className="adm-login">
      <form className="adm-card adm-login__card" onSubmit={signIn}>
        <p className="adm-eyebrow">Philip Owusu Realty</p>
        <h1>Dashboard sign in</h1>
        <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></label>
        <label>Password<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
        <button className="adm-btn adm-btn--gold" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <button type="button" className="adm-link" onClick={forgot}>Forgot password</button>
        {msg && <p className="adm-note">{msg}</p>}
        <Link to="/" className="adm-link">&larr; Back to the website</Link>
      </form>
    </div>
  )
}

function NewPassword({ onDone }) {
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const save = async (e) => {
    e.preventDefault()
    const { error } = await supabase.auth.updateUser({ password })
    if (error) return setMsg(error.message)
    onDone()
  }
  return (
    <div className="adm-login">
      <form className="adm-card adm-login__card" onSubmit={save}>
        <h1>Choose a new password</h1>
        <label>New password<input type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" /></label>
        <button className="adm-btn adm-btn--gold">Save password</button>
        {msg && <p className="adm-note">{msg}</p>}
      </form>
    </div>
  )
}

export default function Admin() {
  const [session, setSession] = useState(undefined)
  const [recovering, setRecovering] = useState(false)
  const [tab, setTab] = useState('listings')
  const [newLeads, setNewLeads] = useState(0)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    document.title = 'Dashboard | Philip Owusu'
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((event, s) => {
      if (event === 'PASSWORD_RECOVERY') setRecovering(true)
      setSession(s)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) return
    supabase.from('leads').select('id', { count: 'exact', head: true }).eq('status', 'New')
      .then(({ count }) => setNewLeads(count || 0))
  }, [session, tab, tick])

  if (!supabase) {
    return (
      <div className="adm-login">
        <div className="adm-card adm-login__card">
          <h1>Dashboard not connected yet</h1>
          <p className="adm-note">The database keys have not been added to this site. Once they are, this page becomes the sign-in screen.</p>
          <Link to="/" className="adm-link">&larr; Back to the website</Link>
        </div>
      </div>
    )
  }
  if (session === undefined) return <div className="adm-login"><p>Loading…</p></div>
  if (recovering && session) return <NewPassword onDone={() => setRecovering(false)} />
  if (!session) return <Login />

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-top__brand">
          <span className="adm-logo">PO</span>
          <div>
            <strong>Dashboard</strong>
            <small>{session.user.email}</small>
          </div>
        </div>
        <nav className="adm-tabs">
          <button className={tab === 'listings' ? 'is-on' : ''} onClick={() => setTab('listings')}>Listings</button>
          <button className={tab === 'leads' ? 'is-on' : ''} onClick={() => setTab('leads')}>
            Leads {newLeads > 0 && <span className="adm-badge">{newLeads}</span>}
          </button>
        </nav>
        <div className="adm-top__actions">
          <a href="/" target="_blank" rel="noreferrer" className="adm-btn adm-btn--ghost">View site</a>
          <button className="adm-btn adm-btn--ghost" onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
      </header>
      <main className="adm-main">
        {tab === 'listings' ? <Listings /> : <Leads onChange={() => setTick((t) => t + 1)} />}
      </main>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'

const STATUSES = ['New', 'Contacted', 'Closed']
const when = (d) => new Date(d).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

export default function Leads({ onChange }) {
  const [leads, setLeads] = useState(null)
  const [filter, setFilter] = useState('')
  const [open, setOpen] = useState(null)

  const load = () =>
    supabase.from('leads').select('*').order('created_at', { ascending: false })
      .then(({ data }) => setLeads(data || []))

  useEffect(() => { load() }, [])

  const update = async (id, patch) => {
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)))
    await supabase.from('leads').update(patch).eq('id', id)
    onChange?.()
  }

  const remove = async (id) => {
    if (!confirm('Delete this lead? This cannot be undone.')) return
    await supabase.from('leads').delete().eq('id', id)
    setLeads((ls) => ls.filter((l) => l.id !== id))
    onChange?.()
  }

  if (!leads) return <p>Loading…</p>
  const shown = leads.filter((l) => !filter || l.status === filter)

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Leads</h1>
          <p className="adm-sub">Everyone who sent the contact form. Newest first.</p>
        </div>
        <select className="adm-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All ({leads.length})</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s} ({leads.filter((l) => l.status === s).length})</option>)}
        </select>
      </div>

      {shown.length === 0 && <div className="adm-card adm-empty">No leads here yet. When someone fills in the contact form, they show up here.</div>}

      <div className="adm-leads">
        {shown.map((l) => (
          <div key={l.id} className={`adm-card adm-lead ${l.status === 'New' ? 'is-new' : ''}`}>
            <div className="adm-lead__top" onClick={() => setOpen(open === l.id ? null : l.id)}>
              <div>
                <strong>{l.first_name} {l.last_name}</strong>
                <span className="adm-pill">{l.interest || 'General'}</span>
                <p className="adm-sub">{when(l.created_at)}</p>
              </div>
              <select
                className={`adm-select adm-status adm-status--${l.status.toLowerCase()}`}
                value={l.status}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => update(l.id, { status: e.target.value })}
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="adm-lead__contact">
              <a href={`mailto:${l.email}`}>{l.email}</a>
              {l.phone && <a href={`tel:${l.phone}`}>{l.phone}</a>}
            </div>
            {(l.home_type || l.area || l.budget || l.beds) && (
              <p className="adm-lead__wants">
                Looking for: {[l.home_type, l.area, l.budget, l.beds && `${l.beds} beds`].filter(Boolean).join(' · ')}
              </p>
            )}
            {l.message && <p className="adm-lead__msg">{l.message}</p>}
            {open === l.id && (
              <div className="adm-lead__more">
                <label>
                  Your private notes
                  <textarea
                    defaultValue={l.notes || ''}
                    placeholder="Called on Tuesday, wants a 4 bed in McLean…"
                    onBlur={(e) => e.target.value !== (l.notes || '') && update(l.id, { notes: e.target.value })}
                  />
                </label>
                <button className="adm-btn adm-btn--danger" onClick={() => remove(l.id)}>Delete lead</button>
              </div>
            )}
            {open !== l.id && (
              <button className="adm-link" onClick={() => setOpen(l.id)}>{l.notes ? 'Notes' : 'Add notes'}</button>
            )}
          </div>
        ))}
      </div>
    </>
  )
}

import { useEffect, useRef, useState } from 'react'
import { supabase, PHOTO_BUCKET } from '../lib/supabase.js'
import { AREAS, HOME_TYPES, STATUSES, formatPrice } from '../data/listings.js'

const BLANK = {
  status: 'For Sale', area: '', street: '', type: 'Single Family', price: '', beds: '', baths: '',
  sqft: '', year: '', description: '', gallery: [], featured: false, published: true,
}

// Shrinks big phone photos before upload so the site stays fast.
async function shrink(file, max = 2000) {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file
  try {
    const bmp = await createImageBitmap(file)
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bmp.width * scale)
    canvas.height = Math.round(bmp.height * scale)
    canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.85))
    return blob || file
  } catch {
    return file
  }
}

async function uploadPhoto(file) {
  const body = await shrink(file)
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
  const { error } = await supabase.storage.from(PHOTO_BUCKET).upload(path, body, { contentType: 'image/jpeg' })
  if (error) throw error
  return supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl
}

function ListingForm({ initial, onClose, onSaved }) {
  const [f, setF] = useState(() => ({ ...BLANK, ...initial, description: initial?.description || '', year: initial?.year ?? '', gallery: initial?.gallery?.length ? initial.gallery : initial?.image ? [initial.image] : [] }))
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState(0)
  const [err, setErr] = useState('')
  const fileRef = useRef()
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const addPhotos = async (files) => {
    setErr('')
    const list = [...files]
    setUploading(list.length)
    for (const file of list) {
      try {
        const url = await uploadPhoto(file)
        setF((p) => ({ ...p, gallery: [...p.gallery, url] }))
      } catch (e) {
        setErr(`Could not upload ${file.name}: ${e.message}`)
      }
      setUploading((n) => n - 1)
    }
  }

  const move = (i, to) => setF((p) => {
    const g = [...p.gallery]
    const [x] = g.splice(i, 1)
    g.splice(to, 0, x)
    return { ...p, gallery: g }
  })
  const drop = (i) => setF((p) => ({ ...p, gallery: p.gallery.filter((_, j) => j !== i) }))

  const save = async (e) => {
    e.preventDefault()
    setBusy(true)
    setErr('')
    const row = {
      status: f.status, area: f.area.trim(), street: f.street.trim(), type: f.type,
      price: Number(f.price) || 0, beds: Number(f.beds) || 0, baths: Number(f.baths) || 0,
      sqft: Number(f.sqft) || 0, year: f.year ? Number(f.year) : null,
      description: f.description.trim() || null,
      gallery: f.gallery, image: f.gallery[0] || null,
      featured: f.featured, published: f.published, updated_at: new Date().toISOString(),
    }
    const q = initial?.id
      ? supabase.from('listings').update(row).eq('id', initial.id)
      : supabase.from('listings').insert(row)
    const { error } = await q
    setBusy(false)
    if (error) return setErr(error.message)
    onSaved()
  }

  return (
    <div className="adm-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="adm-card adm-form" onSubmit={save}>
        <div className="adm-form__head">
          <h2>{initial?.id ? 'Edit listing' : 'New listing'}</h2>
          <button type="button" className="adm-x" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="adm-photos">
          {f.gallery.map((src, i) => (
            <div key={src} className="adm-photo">
              <img src={src} alt="" />
              {i === 0 ? <span className="adm-photo__cover">Cover</span> : (
                <button type="button" className="adm-photo__btn" onClick={() => move(i, 0)}>Make cover</button>
              )}
              <div className="adm-photo__tools">
                {i > 0 && <button type="button" onClick={() => move(i, i - 1)} aria-label="Move left">‹</button>}
                {i < f.gallery.length - 1 && <button type="button" onClick={() => move(i, i + 1)} aria-label="Move right">›</button>}
                <button type="button" onClick={() => drop(i)} aria-label="Remove photo">×</button>
              </div>
            </div>
          ))}
          <button
            type="button"
            className="adm-photo adm-photo--add"
            onClick={() => fileRef.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); addPhotos(e.dataTransfer.files) }}
          >
            {uploading ? `Uploading ${uploading}…` : '+ Add photos'}
            <small>or drag them here</small>
          </button>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { addPhotos(e.target.files); e.target.value = '' }} />
        </div>

        <div className="adm-grid">
          <label className="adm-span2">Street address<input required value={f.street} onChange={set('street')} placeholder="123 Riverside Drive" /></label>
          <label>Area / city
            <input required list="adm-areas" value={f.area} onChange={set('area')} placeholder="McLean" />
            <datalist id="adm-areas">{AREAS.map((a) => <option key={a} value={a} />)}</datalist>
          </label>
          <label>Status
            <select value={f.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label>Home type
            <select value={f.type} onChange={set('type')}>{HOME_TYPES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label>{f.status === 'For Rent' ? 'Rent per month ($)' : 'Price ($)'}<input required type="number" min="0" value={f.price} onChange={set('price')} /></label>
          <label>Bedrooms<input type="number" min="0" step="1" value={f.beds} onChange={set('beds')} /></label>
          <label>Bathrooms<input type="number" min="0" step="0.5" value={f.baths} onChange={set('baths')} /></label>
          <label>Square feet<input type="number" min="0" value={f.sqft} onChange={set('sqft')} /></label>
          <label>Year built<input type="number" min="1700" max="2100" value={f.year ?? ''} onChange={set('year')} /></label>
          <label className="adm-span2">Description
            <textarea rows="6" value={f.description} onChange={set('description')} placeholder="What makes this home special: the kitchen, the light, the lot, the schools…" />
          </label>
          <label className="adm-check"><input type="checkbox" checked={f.published} onChange={set('published')} /> Show on website</label>
          <label className="adm-check"><input type="checkbox" checked={f.featured} onChange={set('featured')} /> Featured</label>
        </div>

        {err && <p className="adm-error">{err}</p>}
        <div className="adm-form__actions">
          <button type="button" className="adm-btn adm-btn--ghost" onClick={onClose}>Cancel</button>
          <button className="adm-btn adm-btn--gold" disabled={busy || uploading > 0}>{busy ? 'Saving…' : 'Save listing'}</button>
        </div>
      </form>
    </div>
  )
}

export default function Listings() {
  const [rows, setRows] = useState(null)
  const [editing, setEditing] = useState(null)
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')

  const load = () =>
    supabase.from('listings').select('*').order('created_at', { ascending: false })
      .then(({ data }) => setRows(data || []))

  useEffect(() => { load() }, [])

  const remove = async (r) => {
    if (!confirm(`Delete ${r.street}? This cannot be undone.`)) return
    await supabase.from('listings').delete().eq('id', r.id)
    load()
  }

  const toggle = async (r) => {
    setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, published: !r.published } : x)))
    await supabase.from('listings').update({ published: !r.published }).eq('id', r.id)
  }

  if (!rows) return <p>Loading…</p>
  const shown = rows
    .filter((r) => !status || r.status === status)
    .filter((r) => !q || `${r.street} ${r.area}`.toLowerCase().includes(q.toLowerCase()))

  const count = (s) => rows.filter((r) => r.status === s).length

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Listings</h1>
          <p className="adm-sub">Changes show on the website right away.</p>
        </div>
        <button className="adm-btn adm-btn--gold" onClick={() => setEditing({})}>+ Add listing</button>
      </div>

      <div className="adm-stats">
        {STATUSES.map((s) => (
          <button key={s} className={`adm-card adm-stat ${status === s ? 'is-on' : ''}`} onClick={() => setStatus(status === s ? '' : s)}>
            <strong>{count(s)}</strong><span>{s}</span>
          </button>
        ))}
      </div>

      <input className="adm-search" placeholder="Search by address or area" value={q} onChange={(e) => setQ(e.target.value)} />

      {shown.length === 0 && <div className="adm-card adm-empty">No listings yet. Press “Add listing” to create your first one.</div>}

      <div className="adm-list">
        {shown.map((r) => (
          <div key={r.id} className={`adm-card adm-row ${r.published ? '' : 'is-hidden'}`}>
            <img src={r.image || '/images/inspo/house-modern.jpg'} alt="" />
            <div className="adm-row__info">
              <strong>{r.street}</strong>
              <span>{r.area} · {r.type} · {r.beds} bd · {r.baths} ba · {Number(r.sqft).toLocaleString()} sf</span>
            </div>
            <span className="adm-pill">{r.status}</span>
            <span className="adm-row__price">{formatPrice({ price: Number(r.price), status: r.status })}</span>
            <div className="adm-row__actions">
              <button className="adm-link" onClick={() => toggle(r)} title="Show or hide on the website">{r.published ? 'Visible' : 'Hidden'}</button>
              <a className="adm-link" href={`/properties/${r.id}`} target="_blank" rel="noreferrer">View</a>
              <button className="adm-btn adm-btn--ghost" onClick={() => setEditing(r)}>Edit</button>
              <button className="adm-link adm-link--danger" onClick={() => remove(r)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {editing && <ListingForm initial={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load() }} />}
    </>
  )
}

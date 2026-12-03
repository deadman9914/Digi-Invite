import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import CardCanvas from '../CardCanvas'
import { OCC, TPL, newDesign, sampleDesign } from '../templates'
import { slugify } from '../util'

export default function Home() {
  const [rows, setRows] = useState(null), [rsvp, setRsvp] = useState({})
  const load = async () => {
    const { data } = await supabase.from('invitations').select('id,title,occasion,design,published,slug').order('updated_at', { ascending: false })
    setRows(data || [])
    const r = await supabase.from('rsvps').select('invitation_id,response,party_size'), a = {}
    ;(r.data || []).forEach((x) => { const o = (a[x.invitation_id] = a[x.invitation_id] || { yes: 0, replies: 0 }); o.replies++; if (x.response === 'yes') o.yes += x.party_size })
    setRsvp(a)
  }
  useEffect(() => { load() }, [])
  const del = async (r) => { if (confirm(`Delete "${r.title}" and its guest list?`)) { await supabase.from('invitations').delete().eq('id', r.id); load() } }
  if (!rows) return <p>Loading…</p>
  return (
    <div>
      <div className="hero">
        <div>
          <h2>Create invitations people remember</h2>
          <p>Pick a template, make it yours, and send it on WhatsApp in minutes.</p>
          <a className="btn gold" href="#/new">Create an invitation</a>
        </div>
        <img src="/logo.svg" alt="" />
      </div>
      <h2>My invitations</h2>
      {!rows.length && <div className="card empty"><p>You haven’t created an invitation yet.</p><a className="btn primary" href="#/new">Choose a template</a></div>}
      <div className="grid">
        {rows.map((r) => (
          <div key={r.id} className="card inv">
            <a href={`#/edit/${r.id}`}><CardCanvas design={r.design} className="thumb" hover />{r.design.s.an && <span className="badge-anim">▶ Animated</span>}</a>
            <b>{r.title}</b>
            <small>{OCC[r.occasion]?.e} {OCC[r.occasion]?.n} · {r.published ? 'Published' : 'Draft'}{rsvp[r.id] ? ` · ${rsvp[r.id].yes} coming (${rsvp[r.id].replies} replies)` : ''}</small>
            <div className="row"><a className="btn primary" href={`#/edit/${r.id}`}>Edit</a><button onClick={() => del(r)}>Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Picker() {
  const [occ, setOcc] = useState('wedding'), [tag, setTag] = useState('All'), [busy, setBusy] = useState(false), [err, setErr] = useState('')
  const all = occ === '__anim'
  const tags = ['All', ...new Set((all ? [] : TPL[occ]).map((t) => t.tag))]
  const list = (all ? Object.keys(TPL) : [occ]).flatMap((o) => TPL[o].map((t, i) => [o, t, i])).filter(([, t]) => all ? t.tag === 'Animated' : tag === 'All' || t.tag === tag)
  const make = async (o, i) => {
    setBusy(true); setErr('')
    const { data, error } = await supabase.from('invitations').insert({ slug: slugify(OCC[o].n), occasion: o, title: `${OCC[o].n} invitation`, design: newDesign(o, i) }).select('id').single()
    setBusy(false)
    if (error) return setErr(error.message)
    location.hash = `#/edit/${data.id}`
  }
  return (
    <div>
      <h2>Pick an occasion and a template</h2>
      <div className="chips">
        <button className={all ? 'active' : ''} onClick={() => { setOcc('__anim'); setTag('All') }}>✨ Animated</button>
        {Object.entries(OCC).map(([k, v]) => <button key={k} className={occ === k ? 'active' : ''} onClick={() => { setOcc(k); setTag('All') }}>{v.e} {v.n}</button>)}
      </div>
      {!all && <div className="chips tags">{tags.map((g) => <button key={g} className={tag === g ? 'active' : ''} onClick={() => setTag(g)}>{g}</button>)}</div>}
      {all && <p className="muted">These cards move like a short video. Hover over one to preview it. You can download them as a GIF or video to share.</p>}
      {err && <p className="err">{err}</p>}
      <div className="grid">
        {list.map(([o, t, i]) => (
          <button key={o + t.n} className="card inv pick" disabled={busy} onClick={() => make(o, i)}>
            <CardCanvas design={sampleDesign(o, i)} className="thumb" hover />
            {t.s.an && <span className="badge-anim">▶ Animated</span>}
            <b>{t.n}</b><small>{all ? OCC[o].n : t.tag} · Use this template</small>
          </button>
        ))}
      </div>
      <p className="muted">Every colour, font, layout, animation and word can be changed after you pick.</p>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import CardCanvas from '../CardCanvas'
import { fmtDate, fmtTime, mapsLink, icsFile, saveBlob } from '../util'
import Watermark from '../Watermark'

export default function Public({ slug }) {
  const token = new URLSearchParams(location.search).get('g')
  const [inv, setInv] = useState(undefined), [name, setName] = useState(''), [resp, setResp] = useState(''), [party, setParty] = useState(1), [note, setNote] = useState('')
  const [done, setDone] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  useEffect(() => { supabase.rpc('get_public_invitation', { p_slug: slug, p_token: token }).then(({ data }) => setInv(data || null)) }, [])
  if (inv === undefined) return <p style={{ padding: 20 }}>Loading…</p>
  if (!inv) return <div className="login"><Watermark /><h1 className="brand">Invitation not found</h1><p className="muted-l">This invitation may not be published yet. Please check the link.</p></div>
  const t = inv.design.t
  const send = async (e) => {
    e.preventDefault(); if (!resp) return setErr('Please choose Yes, Maybe or No')
    setBusy(true); setErr('')
    const { error } = await supabase.rpc('submit_rsvp', { p_slug: slug, p_token: token, p_name: inv.guest || name, p_response: resp, p_party: resp === 'yes' ? +party : 1, p_note: note })
    setBusy(false); error ? setErr(error.message) : setDone(true)
  }
  return (
    <div className="pub">
      <Watermark />
      <CardCanvas design={inv.design} className="card-canvas" live />
      <div className="card pubinfo">
        {(t.date || t.time) && <p><b>{fmtDate(t.date)}</b>{t.time ? ` · ${fmtTime(t.time)}` : ''}</p>}
        {t.venue && <p>{t.venue}{t.addr ? `, ${t.addr}` : ''}</p>}
        <div className="row">
          {t.venue && <a className="btn" target="_blank" rel="noopener" href={mapsLink(t)}>Open in Maps</a>}
          {t.date && <button onClick={() => saveBlob('invitation.ics', icsFile(inv.title, t))}>Add to calendar</button>}
        </div>
      </div>
      <form className="card pubinfo" onSubmit={send}>
        {done ? <><h3>Thank you{inv.guest ? `, ${inv.guest}` : ''}! 🎉</h3><p>Your reply has been sent.</p><button type="button" onClick={() => setDone(false)}>Change my reply</button></> : <>
          <h3>{inv.guest ? `Will you join us, ${inv.guest}?` : 'Will you join us?'}</h3>
          {!inv.guest && <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />}
          <div className="chips">{[['yes', 'Yes, I’ll be there'], ['maybe', 'Maybe'], ['no', 'Can’t make it']].map(([k, l]) => <button type="button" key={k} className={resp === k ? 'active' : ''} onClick={() => setResp(k)}>{l}</button>)}</div>
          {resp === 'yes' && <label>How many people are coming (including you)?<input type="number" min="1" max="20" value={party} onChange={(e) => setParty(e.target.value)} /></label>}
          <input placeholder="Add a note (optional)" value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} />
          {err && <p className="err">{err}</p>}
          <button className="primary" disabled={busy}>Send reply</button>
        </>}
      </form>
      <p className="made"><img src="/logo.svg" alt="" />Made with Invitation Studio</p>
    </div>
  )
}

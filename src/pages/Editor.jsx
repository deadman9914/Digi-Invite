import { useEffect, useRef, useState } from 'react'
import { supabase } from '../supabase'
import CardCanvas from '../CardCanvas'
import { TPL, FONTS, ORN, LAYOUTS, BGS, FRAMES, ANIM, styleOf } from '../templates'
import { linkFor, waLink, saveBlob } from '../util'
import { posterBlob, exportGif, exportVideo } from '../exporters'

const FIELDS = [['tag', 'Small line above'], ['head', 'Heading'], ['names', 'Name(s)'], ['msg', 'Message', 'area'], ['date', 'Date', 'date'], ['time', 'Time', 'time'],
  ['venue', 'Venue'], ['addr', 'Address'], ['host', 'Hosted by'], ['rsvp', 'RSVP contact'], ['dress', 'Dress code']]
const COLORS = [['bg1', 'Background 1'], ['bg2', 'Background 2'], ['ink', 'Main text'], ['acc', 'Accent'], ['soft', 'Soft text']]
const EXTRA_FL = [['fl', 'Flowers / second accent'], ['lf', 'Leaves']], EXTRA_PANEL = [['card', 'Panel'], ['dark', 'Panel text'], ['acc2', 'Panel accent']]
const SELECTS = [['lay', 'Layout', LAYOUTS], ['bgk', 'Background', BGS], ['orn', 'Decoration', ORN], ['frame', 'Border', FRAMES], ['nm', 'Names style', ['script', 'caps']], ['an', 'Animation', ANIM], ['hf', 'Heading font', FONTS.hf], ['nf', 'Script font', FONTS.nf], ['bf', 'Body font', FONTS.bf]]
const DEFAULTS = { lay: 'center', bgk: 'grad', nm: 'script', frame: 'single', an: 'none' }

export default function Editor({ id }) {
  const [inv, setInv] = useState(null), [design, setDesign] = useState(null), [title, setTitle] = useState(''), [published, setPublished] = useState(false)
  const [tab, setTab] = useState('details'), [status, setStatus] = useState(''), ready = useRef(false)

  useEffect(() => { supabase.from('invitations').select('*').eq('id', id).single().then(({ data }) => { if (data) { setInv(data); setDesign(data.design); setTitle(data.title); setPublished(data.published) } }) }, [id])
  useEffect(() => { // autosave
    if (!design) return
    if (!ready.current) { ready.current = true; return }
    setStatus('Saving…')
    const h = setTimeout(async () => {
      const { error } = await supabase.from('invitations').update({ design, title, event_date: design.t.date || null, updated_at: new Date().toISOString() }).eq('id', id)
      setStatus(error ? error.message : 'Saved')
    }, 700)
    return () => clearTimeout(h)
  }, [design, title])

  if (!inv) return <p>Loading…</p>
  const setT = (k, v) => setDesign((d) => ({ ...d, t: { ...d.t, [k]: v } }))
  const setS = (k, v) => setDesign((d) => ({ ...d, s: { ...d.s, [k]: v } }))
  const useTpl = (i) => setDesign((d) => ({ ...d, tpl: i, s: styleOf(d.occasion, i) }))
  const togglePublish = async (v) => { setPublished(v); await supabase.from('invitations').update({ published: v }).eq('id', id) }

  return (
    <div className="editor">
      <section className="panel">
        <div className="row"><input value={title} onChange={(e) => setTitle(e.target.value)} className="title-in" aria-label="Invitation name" /><small className="muted">{status}</small></div>
        <div className="chips">{[['details', 'Details'], ['design', 'Design'], ['guests', 'Guests & RSVP'], ['share', 'Share']].map(([k, l]) => <button key={k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>

        {tab === 'details' && FIELDS.map(([k, l, type]) => (
          <label key={k}>{l}
            {type === 'area' ? <textarea value={design.t[k] || ''} onChange={(e) => setT(k, e.target.value)} /> : <input type={type || 'text'} value={design.t[k] || ''} onChange={(e) => setT(k, e.target.value)} />}
          </label>
        ))}

        {tab === 'design' && (<>
          <label>Templates</label>
          <div className="tplgrid">{TPL[design.occasion].map((t, i) => (
            <button key={t.n} className={'tplbtn' + (design.tpl === i ? ' on' : '')} onClick={() => useTpl(i)} title={t.n}>
              <CardCanvas design={{ ...design, s: styleOf(design.occasion, i) }} className="mini" /><small>{t.n}</small>
            </button>))}</div>
          <div className="colors">{[...COLORS, ...(['bloom', 'leaves', 'balloons', 'bunting'].includes(design.s.orn) || design.s.bgk === 'wash' ? EXTRA_FL : []), ...(['arch', 'split'].includes(design.s.lay) ? EXTRA_PANEL : [])].map(([k, l]) => (
            <label key={k}>{l}<input type="color" value={design.s[k] || ({ fl: design.s.acc, lf: '#6f9a7e', card: '#fffaf0', dark: '#3b2a2a', acc2: design.s.bg1 })[k] || '#000000'} onChange={(e) => setS(k, e.target.value)} /></label>))}</div>
          {SELECTS.map(([k, l, opts]) => <label key={k}>{l}<select value={design.s[k] || DEFAULTS[k] || opts[0]} onChange={(e) => setS(k, k === 'an' && e.target.value === 'none' ? '' : e.target.value)}>{opts.map((o) => <option key={o}>{o}</option>)}</select></label>)}
          <button onClick={() => useTpl(design.tpl)}>Reset to template colours and fonts</button>
        </>)}

        {tab === 'guests' && <Guests inv={inv} design={design} published={published} />}
        {tab === 'share' && <Share inv={inv} design={design} title={title} published={published} setPublished={togglePublish} />}
      </section>
      <aside className="preview"><CardCanvas design={design} id="card" className="card-canvas" live /></aside>
    </div>
  )
}

const message = (inv, design, name, link) => [name ? `Dear ${name},` : 'Hello!', '', design.t.msg, '', `${design.t.head}${design.t.names ? ' – ' + design.t.names : ''}`, '', `View the invitation and RSVP: ${link}`].join('\n')

function Guests({ inv, design, published }) {
  const [guests, setGuests] = useState([]), [rsvps, setRsvps] = useState([]), [name, setName] = useState(''), [phone, setPhone] = useState('')
  const load = async () => {
    const [g, r] = await Promise.all([supabase.from('guests').select('*').eq('invitation_id', inv.id).order('created_at'), supabase.from('rsvps').select('*').eq('invitation_id', inv.id).order('updated_at', { ascending: false })])
    setGuests(g.data || []); setRsvps(r.data || [])
  }
  useEffect(() => { load() }, [])
  const add = async (e) => { e.preventDefault(); await supabase.from('guests').insert({ invitation_id: inv.id, name: name.trim(), phone: phone.trim() || null }); setName(''); setPhone(''); load() }
  const remove = async (g) => { await supabase.from('guests').delete().eq('id', g.id); load() }
  const by = Object.fromEntries(rsvps.filter((r) => r.guest_id).map((r) => [r.guest_id, r]))
  const yes = rsvps.filter((r) => r.response === 'yes').reduce((s, r) => s + r.party_size, 0)
  const count = (x) => rsvps.filter((r) => r.response === x).length
  return (<>
    {!published && <p className="banner">Publish the invitation (Share tab) before guests can open their links.</p>}
    <div className="stats"><div><b>{yes}</b><small>people coming</small></div><div><b>{count('maybe')}</b><small>maybe</small></div><div><b>{count('no')}</b><small>can’t make it</small></div><div><b>{guests.filter((g) => !by[g.id]).length}</b><small>no reply yet</small></div></div>
    <form className="row" onSubmit={add}><input placeholder="Guest name" value={name} onChange={(e) => setName(e.target.value)} required /><input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ maxWidth: 140 }} /><button className="primary">Add</button></form>
    {guests.map((g) => {
      const link = linkFor(inv.slug, g.token), r = by[g.id]
      return (
        <div key={g.id} className="g"><div><b>{g.name}</b><br /><small className="muted">{r ? `${r.response === 'yes' ? 'Coming' : r.response === 'no' ? 'Can’t come' : 'Maybe'}${r.response === 'yes' ? ` · ${r.party_size}` : ''}${r.note ? ` · “${r.note}”` : ''}` : 'No reply yet'}</small></div>
          <span className="row"><a className="btn primary" target="_blank" rel="noopener" href={waLink(g.phone, message(inv, design, g.name, link))}>WhatsApp</a><button onClick={() => navigator.clipboard?.writeText(link)}>Copy link</button><button onClick={() => remove(g)}>✕</button></span></div>
      )
    })}
    {rsvps.filter((r) => !r.guest_id).length > 0 && <><h4>Replies from the open link</h4>{rsvps.filter((r) => !r.guest_id).map((r) => <div key={r.id} className="g"><b>{r.name}</b><small>{r.response}{r.response === 'yes' ? ` · ${r.party_size}` : ''}{r.note ? ` · “${r.note}”` : ''}</small></div>)}</>}
    <button onClick={load}>Refresh replies</button>
  </>)
}

function Share({ inv, design, title, published, setPublished }) {
  const link = linkFor(inv.slug), [busy, setBusy] = useState(''), [pct, setPct] = useState(0), [err, setErr] = useState('')
  const name = title || 'invitation'
  const run = async (kind) => {
    setBusy(kind); setPct(0); setErr('')
    try {
      if (kind === 'png') saveBlob(`${name}.png`, await posterBlob(design))
      if (kind === 'gif') saveBlob(`${name}.gif`, await exportGif(design, setPct))
      if (kind === 'video') { const { blob, ext } = await exportVideo(design, setPct); saveBlob(`${name}.${ext}`, blob) }
    } catch (e) { setErr(e.message) }
    setBusy('')
  }
  return (<>
    <label className="sw"><input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Published (anyone with the link can view and RSVP)</label>
    <label>Public link<input readOnly value={link} onFocus={(e) => e.target.select()} /></label>
    <div className="row">
      <button onClick={() => navigator.clipboard?.writeText(link)}>Copy link</button>
      <a className="btn primary" target="_blank" rel="noopener" href={waLink('', message(inv, design, '', link))}>Share on WhatsApp</a>
    </div>
    <h4>Download</h4>
    <div className="row">
      <button disabled={!!busy} onClick={() => run('png')}>Picture (PNG)</button>
      {design.s.an && <button disabled={!!busy} onClick={() => run('gif')}>{busy === 'gif' ? `Making GIF ${Math.round(pct * 100)}%` : 'Animated GIF'}</button>}
      {design.s.an && <button disabled={!!busy} onClick={() => run('video')}>{busy === 'video' ? `Recording ${Math.round(pct * 100)}%` : 'Video'}</button>}
    </div>
    {design.s.an && <p className="muted"><small>The GIF plays everywhere, including WhatsApp. The video is recorded live, so keep this tab open for about 6 seconds. It works best in Chrome.</small></p>}
    {err && <p className="err">{err}</p>}
    <p className="muted">Tip: add guests in the Guests tab to send each person their own link, so you can see who has replied. The link shows the animated card.</p>
  </>)
}

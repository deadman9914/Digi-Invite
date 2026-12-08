import { useEffect, useRef, useState } from 'react'
import { supabase } from '../supabase'
import CardCanvas from '../CardCanvas'
import { TPL, FONTS, ORN, LAYOUTS, BGS, FRAMES, ANIM, LANGS, PHOTO_SHAPES, wording, styleOf } from '../templates'
import { linkFor, waLink, saveBlob, eventsOf } from '../util'
import { uploadPhoto, uploadAudio, uploadOg } from '../media'
import { PRESETS, createPlayer } from '../music'
import { posterBlob, exportGif, exportVideo, ogBlob } from '../exporters'

const FIELDS = [['tag', 'Small line above'], ['head', 'Heading'], ['names', 'Name(s)'], ['msg', 'Message', 'area'], ['date', 'Date', 'date'], ['time', 'Time', 'time'],
  ['venue', 'Venue'], ['addr', 'Address'], ['host', 'Hosted by'], ['rsvp', 'RSVP contact'], ['dress', 'Dress code']]
const COLORS = [['bg1', 'Background 1'], ['bg2', 'Background 2'], ['ink', 'Main text'], ['acc', 'Accent'], ['soft', 'Soft text']]
const EXTRA_FL = [['fl', 'Flowers / second accent'], ['lf', 'Leaves']], EXTRA_PANEL = [['card', 'Panel'], ['dark', 'Panel text'], ['acc2', 'Panel accent']]
const SELECTS = [['lay', 'Layout', LAYOUTS], ['bgk', 'Background', BGS], ['orn', 'Decoration', ORN], ['frame', 'Border', FRAMES], ['nm', 'Names style', ['script', 'caps']], ['an', 'Animation', ANIM], ['hf', 'Heading font', FONTS.hf], ['nf', 'Script font', FONTS.nf], ['bf', 'Body font', FONTS.bf]]
const SHAPE_LABEL = { circle: 'Circle', arch: 'Arch', frame: 'Polaroid', round: 'Rounded square', bg: 'Full background' }
const DEFAULTS = { lay: 'center', bgk: 'grad', nm: 'script', frame: 'single', an: 'none' }

export default function Editor({ id }) {
  const [inv, setInv] = useState(null), [design, setDesign] = useState(null), [title, setTitle] = useState(''), [published, setPublished] = useState(false)
  const [tab, setTab] = useState('details'), [status, setStatus] = useState(''), ready = useRef(false)
  const [busyPhoto, setBusyPhoto] = useState(false), [photoErr, setPhotoErr] = useState(''), [playing, setPlaying] = useState(false), player = useRef(null)
  useEffect(() => () => player.current?.stop(), [])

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
  useEffect(() => { // keep the link-preview picture up to date while the invitation is published
    if (!inv || !design || !published) return
    const h = setTimeout(async () => {
      try { const url = await uploadOg(await ogBlob(design), inv.owner, id); await supabase.from('invitations').update({ og_url: `${url}?v=${Date.now()}` }).eq('id', id) } catch { /* the link still works without the picture */ }
    }, 3500)
    return () => clearTimeout(h)
  }, [JSON.stringify(design), published, inv?.owner])

  if (!inv) return <p>Loading…</p>
  const setT = (k, v) => setDesign((d) => ({ ...d, t: { ...d.t, [k]: v } }))
  const setS = (k, v) => setDesign((d) => ({ ...d, s: { ...d.s, [k]: v } }))
  const useTpl = (i) => setDesign((d) => ({ ...d, tpl: i, s: styleOf(d.occasion, i) }))
  const setP = (patch) => setDesign((d) => ({ ...d, p: { url: '', shape: 'circle', zoom: 1, ox: 0, oy: 0, ov: 0.45, ...(d.p || {}), ...patch } }))
  const setX = (patch) => { if ('music' in patch || 'musicUrl' in patch) { player.current?.stop(); player.current = null; setPlaying(false) } setDesign((d) => ({ ...d, x: { env: true, cd: true, music: 'none', musicUrl: '', ...(d.x || {}), ...patch } })) }
  const setEv = (i, patch) => setDesign((d) => ({ ...d, ev: (d.ev || []).map((e, k) => (k === i ? { ...e, ...patch } : e)) }))
  const addEv = () => setDesign((d) => ({ ...d, ev: [...(d.ev || []), { id: Math.random().toString(36).slice(2, 7), name: '', date: '', time: '', venue: '', addr: '', note: '' }] }))
  const delEv = (i) => setDesign((d) => ({ ...d, ev: (d.ev || []).filter((_, k) => k !== i) }))
  const fillWording = () => setDesign((d) => ({ ...d, t: { ...d.t, ...wording(d.occasion, d.lang || 'en') } }))
  const addPhoto = async (file) => { if (!file) return; setBusyPhoto(true); setPhotoErr(''); try { const url = await uploadPhoto(file, inv.owner); setP({ url, shape: design.p?.shape || 'circle' }) } catch (e) { setPhotoErr(e.message) } setBusyPhoto(false) }
  const addMusic = async (file) => { if (!file) return; try { setX({ musicUrl: await uploadAudio(file, inv.owner), music: 'file' }) } catch (e) { alert(e.message) } }
  const previewMusic = () => { if (player.current) { player.current.stop(); player.current = null; setPlaying(false); return } player.current = createPlayer(design.x || {}); player.current.start(); setPlaying(true) }
  const togglePublish = async (v) => { setPublished(v); await supabase.from('invitations').update({ published: v }).eq('id', id) }

  return (
    <div className="editor">
      <section className="panel">
        <div className="row"><input value={title} onChange={(e) => setTitle(e.target.value)} className="title-in" aria-label="Invitation name" /><small className="muted">{status}</small></div>
        <div className="chips">{[['details', 'Details'], ['design', 'Design'], ['photo', 'Photo'], ['functions', 'Functions'], ['extras', 'Extras'], ['guests', 'Guests & RSVP'], ['share', 'Share']].map(([k, l]) => <button key={k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>

        {tab === 'details' && (<>
          <div className="row"><label style={{ flex: 1 }}>Language<select value={design.lang || 'en'} onChange={(e) => setDesign((d) => ({ ...d, lang: e.target.value }))}>{Object.entries(LANGS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label><button onClick={fillWording}>Use suggested wording</button></div>
          <p className="muted"><small>Type Hindi or Telugu in any box and the card switches to a matching font by itself. The language setting also changes the date, time and the words RSVP / Dress code / Hosted by. Please have a native speaker read the suggested wording before you send it.</small></p>
          {FIELDS.map(([k, l, type]) => (
            <label key={k}>{l}
              {type === 'area' ? <textarea value={design.t[k] || ''} onChange={(e) => setT(k, e.target.value)} /> : <input type={type || 'text'} value={design.t[k] || ''} onChange={(e) => setT(k, e.target.value)} />}
            </label>
          ))}
        </>)}

        {tab === 'photo' && (<>
          <p className="muted">Add a photo of the couple, the birthday child or the venue. It is placed on the card in the shape you choose.</p>
          <label>Photo<input type="file" accept="image/*" disabled={busyPhoto} onChange={(e) => addPhoto(e.target.files[0])} /></label>
          {busyPhoto && <p className="muted">Uploading…</p>}{photoErr && <p className="err">{photoErr}</p>}
          {design.p?.url && (<>
            <img className="photo-prev" src={design.p.url} alt="" />
            <label>Shape<select value={design.p.shape || 'circle'} onChange={(e) => setP({ shape: e.target.value })}>{PHOTO_SHAPES.map((o) => <option key={o} value={o}>{SHAPE_LABEL[o]}</option>)}</select></label>
            <label>Zoom<input type="range" min="1" max="2.5" step="0.05" value={design.p.zoom || 1} onChange={(e) => setP({ zoom: +e.target.value })} /></label>
            <label>Move left / right<input type="range" min="-50" max="50" value={design.p.ox || 0} onChange={(e) => setP({ ox: +e.target.value })} /></label>
            <label>Move up / down<input type="range" min="-50" max="50" value={design.p.oy || 0} onChange={(e) => setP({ oy: +e.target.value })} /></label>
            {design.p.shape === 'bg' && <label>Darken the photo so the words are easy to read<input type="range" min="0" max="85" value={Math.round((design.p.ov ?? 0.45) * 100)} onChange={(e) => setP({ ov: +e.target.value / 100 })} /></label>}
            <button onClick={() => setP({ url: '' })}>Remove photo</button>
          </>)}
          <p className="muted"><small>A photo takes space on the card, so the text is set a little smaller. Keep the message short.</small></p>
        </>)}

        {tab === 'functions' && (<>
          <p className="muted">Planning several functions (Haldi, Sangeet, Wedding, Reception)? Your main event is the card itself. Add the other functions here. Guests see the full schedule on your link and tell you which ones they will attend.</p>
          {(design.ev || []).map((e, i) => (
            <div key={e.id} className="fn">
              <div className="row"><input placeholder="Function name (e.g. Haldi)" value={e.name} onChange={(x) => setEv(i, { name: x.target.value })} /><button onClick={() => delEv(i)} aria-label="Remove function">✕</button></div>
              <div className="two"><input type="date" value={e.date || ''} onChange={(x) => setEv(i, { date: x.target.value })} /><input type="time" value={e.time || ''} onChange={(x) => setEv(i, { time: x.target.value })} /></div>
              <input placeholder="Venue" value={e.venue || ''} onChange={(x) => setEv(i, { venue: x.target.value })} />
              <input placeholder="Address" value={e.addr || ''} onChange={(x) => setEv(i, { addr: x.target.value })} />
              <input placeholder="Dress code or note (optional)" value={e.note || ''} onChange={(x) => setEv(i, { note: x.target.value })} />
            </div>
          ))}
          <button onClick={addEv}>+ Add a function</button>
        </>)}

        {tab === 'extras' && (<>
          <label className="sw"><input type="checkbox" checked={design.x?.env !== false} onChange={(e) => setX({ env: e.target.checked })} /> Envelope-opening intro on the guest page</label>
          <label className="sw"><input type="checkbox" checked={design.x?.cd !== false} onChange={(e) => setX({ cd: e.target.checked })} /> Countdown to the event</label>
          <label>Background music
            <select value={design.x?.music || 'none'} onChange={(e) => setX({ music: e.target.value })}>
              <option value="none">No music</option>{Object.entries(PRESETS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}<option value="file">My own music file</option>
            </select>
          </label>
          {design.x?.music === 'file' && (<><label>Upload a music file (MP3, under 8 MB)<input type="file" accept="audio/*" onChange={(e) => addMusic(e.target.files[0])} /></label>{design.x.musicUrl && <small className="muted">Music file added.</small>}</>)}
          {design.x?.music && design.x.music !== 'none' && <div className="row"><button onClick={previewMusic}>{playing ? 'Stop preview' : 'Preview music'}</button></div>}
          <p className="muted"><small>Music starts when the guest taps the envelope (phones only allow sound after a tap), and guests can switch it off. Upload only music you have the right to use.</small></p>
        </>)}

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
    {(design.ev || []).length > 0 && (
      <table className="fntable"><thead><tr><th>Function</th><th>People attending</th></tr></thead>
        <tbody>{eventsOf(design).map((e) => <tr key={e.id}><td>{e.name || 'Function'}</td><td>{rsvps.reduce((n, r) => n + (r.functions?.[e.id] === 'yes' ? r.party_size : 0), 0)}</td></tr>)}</tbody></table>
    )}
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

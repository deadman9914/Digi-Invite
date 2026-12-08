import { useEffect, useRef, useState } from 'react'
import { supabase } from '../supabase'
import CardCanvas from '../CardCanvas'
import Watermark from '../Watermark'
import { fmtDate, fmtTime, mapsLink, icsFile, saveBlob, eventsOf, startOf } from '../util'
import { createPlayer } from '../music'

// words on the guest page, in the language the host chose
const I18N = {
  en: { open: 'Tap to open', for: 'For', schedule: 'Schedule', maps: 'Open in Maps', cal: 'Add to calendar', join: 'Will you join us?', joinN: (n) => `Will you join us, ${n}?`, yes: 'Yes, I’ll be there', maybe: 'Maybe', no: 'Can’t make it', name: 'Your name', which: 'Which functions will you attend?', many: 'How many people are coming (including you)?', note: 'Add a note (optional)', send: 'Send reply', pick: 'Please choose Yes, Maybe or No', thanks: 'Thank you', sent: 'Your reply has been sent.', change: 'Change my reply', days: 'days', hours: 'hours', mins: 'minutes', secs: 'seconds', started: 'The celebration has begun!', made: 'Made with Invitation Studio', music: 'Music', loading: 'Loading…', nf: 'Invitation not found', nfd: 'This invitation may not be published yet. Please check the link.' },
  hi: { open: 'खोलने के लिए छुएँ', for: 'प्रिय', schedule: 'कार्यक्रम', maps: 'नक्शे में देखें', cal: 'कैलेंडर में जोड़ें', join: 'क्या आप आएँगे?', joinN: (n) => `${n}, क्या आप आएँगे?`, yes: 'हाँ, मैं आऊँगा/आऊँगी', maybe: 'शायद', no: 'नहीं आ पाऊँगा/पाऊँगी', name: 'आपका नाम', which: 'आप किन कार्यक्रमों में आएँगे?', many: 'कितने लोग आएँगे (आप सहित)?', note: 'संदेश लिखें (वैकल्पिक)', send: 'उत्तर भेजें', pick: 'कृपया हाँ, शायद या नहीं चुनें', thanks: 'धन्यवाद', sent: 'आपका उत्तर भेज दिया गया है।', change: 'उत्तर बदलें', days: 'दिन', hours: 'घंटे', mins: 'मिनट', secs: 'सेकंड', started: 'उत्सव शुरू हो गया है!', made: 'Invitation Studio से बनाया गया', music: 'संगीत', loading: 'लोड हो रहा है…', nf: 'निमंत्रण नहीं मिला', nfd: 'हो सकता है यह निमंत्रण अभी प्रकाशित न हुआ हो। कृपया लिंक जाँचें।' },
  te: { open: 'తెరవడానికి తాకండి', for: 'ప్రియమైన', schedule: 'కార్యక్రమాలు', maps: 'మ్యాప్‌లో చూడండి', cal: 'క్యాలెండర్‌కు జోడించండి', join: 'మీరు వస్తారా?', joinN: (n) => `${n} గారూ, మీరు వస్తారా?`, yes: 'అవును, వస్తాను', maybe: 'బహుశా', no: 'రాలేను', name: 'మీ పేరు', which: 'మీరు ఏ కార్యక్రమాలకు హాజరవుతారు?', many: 'ఎంతమంది వస్తున్నారు (మీతో కలిపి)?', note: 'సందేశం రాయండి (ఐచ్ఛికం)', send: 'సమాధానం పంపండి', pick: 'దయచేసి అవును, బహుశా లేదా రాలేను ఎంచుకోండి', thanks: 'ధన్యవాదాలు', sent: 'మీ సమాధానం పంపబడింది.', change: 'సమాధానం మార్చండి', days: 'రోజులు', hours: 'గంటలు', mins: 'నిమిషాలు', secs: 'సెకన్లు', started: 'వేడుక మొదలైంది!', made: 'Invitation Studio తో రూపొందించబడింది', music: 'సంగీతం', loading: 'లోడ్ అవుతోంది…', nf: 'ఆహ్వానం కనుగొనబడలేదు', nfd: 'ఈ ఆహ్వానం ఇంకా ప్రచురించబడకపోవచ్చు. దయచేసి లింక్‌ను తనిఖీ చేయండి.' },
}
const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Countdown({ target, L }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const h = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(h) }, [])
  const ms = target - now
  if (ms <= 0) return ms > -6 * 36e5 ? <p className="cd-done">{L.started}</p> : null
  const parts = [[Math.floor(ms / 864e5), L.days], [Math.floor(ms / 36e5) % 24, L.hours], [Math.floor(ms / 6e4) % 60, L.mins], [Math.floor(ms / 1e3) % 60, L.secs]]
  return <div className="cd">{parts.map(([v, l]) => <div key={l}><b>{String(v).padStart(2, '0')}</b><small>{l}</small></div>)}</div>
}

// the sealed envelope: tap, the flap opens, the card slides out, then the page appears
function Envelope({ design, guest, L, onOpen, onDone }) {
  const [open, setOpen] = useState(false), s = design.s
  const tap = () => { if (open) return; setOpen(true); onOpen(); setTimeout(onDone, 2400) }
  return (
    <div className={'env-wrap' + (open ? ' leaving' : '')} style={{ '--c1': s.bg1, '--c2': s.bg2, '--gold': s.acc, '--ink': s.ink }} onClick={tap} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && tap()}>
      <div className={'env' + (open ? ' open' : '')}>
        <div className="env-back" />
        <div className="env-card"><CardCanvas design={design} className="env-canvas" /></div>
        <div className="env-front" />
        <div className="env-flap" />
        <div className="env-seal">♥</div>
      </div>
      {guest && <p className="env-for">{L.for} {guest}</p>}
      <p className="env-tap">{L.open}</p>
    </div>
  )
}

export default function Public({ slug }) {
  const token = new URLSearchParams(location.search).get('g')
  const [inv, setInv] = useState(undefined), [env, setEnv] = useState(true), [musicOn, setMusicOn] = useState(false), player = useRef(null)
  const [name, setName] = useState(''), [resp, setResp] = useState(''), [party, setParty] = useState(1), [note, setNote] = useState(''), [fn, setFn] = useState({})
  const [done, setDone] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  useEffect(() => { supabase.rpc('get_public_invitation', { p_slug: slug, p_token: token }).then(({ data }) => setInv(data || null)); return () => player.current?.stop() }, [])
  const lang = inv?.design?.lang || 'en', L = I18N[lang] || I18N.en
  if (inv === undefined) return <p style={{ padding: 20 }}>{L.loading}</p>
  if (!inv) return <div className="login"><Watermark /><h1 className="brand">{L.nf}</h1><p className="muted-l">{L.nfd}</p></div>

  const d = inv.design, x = d.x || {}, evs = eventsOf(d), multi = evs.length > 1, on = (id) => fn[id] !== false
  const hasMusic = x.music && x.music !== 'none'
  const startMusic = () => { if (!hasMusic) return; player.current = player.current || createPlayer(x); player.current.start(); setMusicOn(true) }
  const toggleMusic = () => { if (musicOn) { player.current?.stop(); player.current = null; setMusicOn(false) } else startMusic() }
  const target = x.cd !== false ? evs.map(startOf).filter(Boolean).find((t) => t.getTime() > Date.now() - 6 * 36e5) : null
  const showEnv = env && x.env !== false && !reduced()

  const send = async (e) => {
    e.preventDefault(); if (!resp) return setErr(L.pick)
    setBusy(true); setErr('')
    const functions = multi ? Object.fromEntries(evs.map((v) => [v.id, resp === 'yes' && on(v.id) ? 'yes' : 'no'])) : null
    const { error } = await supabase.rpc('submit_rsvp', { p_slug: slug, p_token: token, p_name: inv.guest || name, p_response: resp, p_party: resp === 'yes' ? +party : 1, p_note: note, p_functions: functions })
    setBusy(false); error ? setErr(error.message) : setDone(true)
  }

  return (
    <div className="pub">
      <Watermark />
      {showEnv && <Envelope design={d} guest={inv.guest} L={L} onOpen={startMusic} onDone={() => setEnv(false)} />}
      <CardCanvas design={d} className="card-canvas" live />
      {target && <div className="card pubinfo"><Countdown target={target.getTime()} L={L} /></div>}
      {evs.length > 0 && (
        <div className="card pubinfo">
          {multi && <h3>{L.schedule}</h3>}
          {evs.map((v) => (
            <div key={v.id} className="ev">
              {multi && <b>{v.name}</b>}
              {(v.date || v.time) && <span>{fmtDate(v.date, lang)}{v.time ? ` · ${fmtTime(v.time, lang)}` : ''}</span>}
              {v.venue && <span>{v.venue}{v.addr ? `, ${v.addr}` : ''}</span>}
              {v.note && <small className="muted">{v.note}</small>}
              <div className="row">
                {v.venue && <a className="btn" target="_blank" rel="noopener" href={mapsLink(v)}>{L.maps}</a>}
                {v.date && <button onClick={() => saveBlob('invitation.ics', icsFile(v.name || inv.title, v))}>{L.cal}</button>}
              </div>
            </div>
          ))}
        </div>
      )}
      <form className="card pubinfo" onSubmit={send}>
        {done ? <><h3>{L.thanks}{inv.guest ? `, ${inv.guest}` : ''}! 🎉</h3><p>{L.sent}</p><button type="button" onClick={() => setDone(false)}>{L.change}</button></> : <>
          <h3>{inv.guest ? L.joinN(inv.guest) : L.join}</h3>
          {!inv.guest && <input placeholder={L.name} value={name} onChange={(e) => setName(e.target.value)} required />}
          <div className="chips">{[['yes', L.yes], ['maybe', L.maybe], ['no', L.no]].map(([k, l]) => <button type="button" key={k} className={resp === k ? 'active' : ''} onClick={() => setResp(k)}>{l}</button>)}</div>
          {resp === 'yes' && multi && <div><label>{L.which}</label>{evs.map((v) => <label key={v.id} className="chk"><input type="checkbox" checked={on(v.id)} onChange={() => setFn({ ...fn, [v.id]: !on(v.id) })} />{v.name || '…'} <small className="muted">{fmtDate(v.date, lang)}</small></label>)}</div>}
          {resp === 'yes' && <label>{L.many}<input type="number" min="1" max="20" value={party} onChange={(e) => setParty(e.target.value)} /></label>}
          <input placeholder={L.note} value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} />
          {err && <p className="err">{err}</p>}
          <button className="primary" disabled={busy}>{L.send}</button>
        </>}
      </form>
      <p className="made"><img src="/logo.svg" alt="" />{L.made}</p>
      {hasMusic && !showEnv && <button className="music-btn" onClick={toggleMusic} aria-label={L.music}>{musicOn ? '🔊' : '🔇'} {L.music}</button>}
    </div>
  )
}

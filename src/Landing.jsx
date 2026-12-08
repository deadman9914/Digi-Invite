import CardCanvas from './CardCanvas'
import Watermark from './Watermark'
import { OCC, TPL, sampleDesign } from './templates'

const pick = (occ, name) => sampleDesign(occ, Math.max(0, TPL[occ].findIndex((t) => t.n === name)))
const FEATURES = [
  ['🎨', '76 designs, 15 occasions', 'Weddings, haldi, sangeet, birthdays, baby showers and more, in styles from traditional to modern.'],
  ['✨', 'Cards that move', 'Falling petals, fireworks, confetti and balloons. Save as a GIF or video for WhatsApp.'],
  ['📷', 'Your own photos', 'Put the couple or the birthday child on the card, in a circle, arch or polaroid frame.'],
  ['🗣️', 'English, हिन्दी, తెలుగు', 'Write in Hindi or Telugu and the card picks fonts that look right.'],
  ['💌', 'Envelope, music and countdown', 'Guests tap a sealed envelope, hear soft music and see the days to go.'],
  ['✅', 'RSVPs without the chasing', 'Send each guest their own link on WhatsApp and see who is coming to which function.'],
]
const STRIP = [['wedding', 'Greenery Arch'], ['haldi', 'Marigold Garland'], ['sangeet', 'Neon Night'], ['birthday', 'Big Number'], ['kids', 'Balloon Party'], ['baby', 'Woodland'], ['cocktail', 'Black & Gold'], ['festival', 'Diwali Glow']]

export default function Landing() {
  return (
    <div className="land">
      <Watermark />
      <nav className="l-nav">
        <a className="logo" href="#/"><img src="/logo.svg" alt="" />Invitation Studio</a>
        <span style={{ flex: 1 }} />
        <a className="btn" href="#/login">Sign in</a>
        <a className="btn primary" href="#/signup">Create free account</a>
      </nav>

      <header className="l-hero">
        <div>
          <h1>Invitations people open, enjoy and reply to.</h1>
          <p>Design a beautiful invitation in minutes, with photos, animation and music. Send it on WhatsApp, and see who is coming.</p>
          <div className="row"><a className="btn primary big" href="#/signup">Create your invitation</a><a className="btn big" href="#/login">I already have an account</a></div>
          <p className="muted"><small>Free to start. No design skills needed.</small></p>
        </div>
        <div className="l-cards" aria-hidden="true">
          <CardCanvas design={pick('sangeet', 'Dance Floor')} className="l-card l1" />
          <CardCanvas design={pick('birthday', 'Confetti Pop')} className="l-card l3" />
          <CardCanvas design={pick('wedding', 'Falling Petals')} className="l-card l2" live />
        </div>
      </header>

      <section className="l-sec">
        <h2>Everything for a celebration</h2>
        <div className="l-feats">{FEATURES.map(([e, t, d]) => <div key={t} className="card"><span className="l-emo">{e}</span><b>{t}</b><p>{d}</p></div>)}</div>
      </section>

      <section className="l-sec">
        <h2>For every occasion</h2>
        <div className="chips l-occ">{Object.values(OCC).map((o) => <a key={o.n} className="btn" href="#/signup">{o.e} {o.n}</a>)}</div>
        <div className="l-strip">{STRIP.map(([o, n]) => <CardCanvas key={n} design={pick(o, n)} className="l-thumb" />)}</div>
      </section>

      <section className="l-sec">
        <h2>How it works</h2>
        <div className="l-feats three">
          {[['1', 'Pick a template', 'Choose the occasion and a design you love.'], ['2', 'Make it yours', 'Change the words, colours, photo, language and music.'], ['3', 'Send and track', 'Share a link on WhatsApp and watch the replies arrive.']].map(([n, t, d]) => <div key={n} className="card"><span className="l-num">{n}</span><b>{t}</b><p>{d}</p></div>)}
        </div>
        <div className="l-cta"><a className="btn primary big" href="#/signup">Start free</a></div>
      </section>
      <footer className="l-foot"><img src="/logo.svg" alt="" />Invitation Studio</footer>
    </div>
  )
}

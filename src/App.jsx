import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import Home, { Picker } from './pages/Home'
import Editor from './pages/Editor'
import Public from './pages/Public'
import Watermark from './Watermark'
import Landing from './Landing'

function Login({ signup: startSignup = false }) {
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [err, setErr] = useState(''), [signup, setSignup] = useState(startSignup)
  async function submit(e) {
    e.preventDefault(); setErr('')
    const { error } = await (signup ? supabase.auth.signUp : supabase.auth.signInWithPassword).call(supabase.auth, { email, password })
    if (error) setErr(error.message); else if (signup) setErr('Account created. If email confirmation is on, confirm it, then sign in.')
  }
  return (
    <div className="login">
      <Watermark />
      <img className="login-logo" src="/logo.svg" alt="" />
      <h1 className="brand">Invitation Studio</h1>
      <p className="muted-l">Design and send invitations for weddings, parties and every celebration.</p>
      <form onSubmit={submit} className="card">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password (6+ characters)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        {err && <p className="err">{err}</p>}
        <button className="primary">{signup ? 'Create account' : 'Sign in'}</button>
        <a href="#" onClick={(e) => { e.preventDefault(); setSignup(!signup) }}>{signup ? 'Have an account? Sign in' : 'New here? Create a free account'}</a>
        <a href="#/">← Back to the home page</a>
      </form>
    </div>
  )
}

function Studio() {
  const [session, setSession] = useState(undefined), [hash, setHash] = useState(location.hash)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    const h = () => setHash(location.hash); window.addEventListener('hashchange', h)
    return () => { sub.subscription.unsubscribe(); window.removeEventListener('hashchange', h) }
  }, [])
  if (session === undefined) return <p style={{ padding: 20 }}>Loading…</p>
  if (!session) return hash === '#/login' || hash === '#/signup' ? <Login key={hash} signup={hash === '#/signup'} /> : <Landing />
  const m = hash.match(/^#\/edit\/(.+)$/)
  return (
    <div className="shell">
      <Watermark />
      <header className="top">
        <a className="logo" href="#/"><img src="/logo.svg" alt="" />Invitation Studio</a>
        <a className="btn" href="#/new">+ New invitation</a>
        <span style={{ flex: 1 }} />
        <small>{session.user.email}</small>
        <button onClick={() => supabase.auth.signOut()}>Log out</button>
      </header>
      <main>{m ? <Editor id={m[1]} key={m[1]} /> : hash === '#/new' ? <Picker /> : <Home />}</main>
    </div>
  )
}

export default function App() {
  const p = location.pathname
  return p.startsWith('/i/') ? <Public slug={p.slice(3).replace(/\/$/, '')} /> : <Studio />
}

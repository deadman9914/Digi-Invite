// Makes WhatsApp / social link previews show the invitation picture.
// For /i/<slug> it returns the normal app page with Open Graph tags added. Uses the same two Supabase variables as the app.
export const config = { path: '/i/*' }
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export default async (req) => {
  const url = new URL(req.url)
  const slug = decodeURIComponent(url.pathname.split('/')[2] || '')
  let html = await (await fetch(new URL('/index.html', url.origin))).text()
  try {
    const base = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL
    const key = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY
    const r = await fetch(`${base}/rest/v1/rpc/get_public_invitation`, {
      method: 'POST', headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_slug: slug, p_token: null }),
    })
    const inv = await r.json()
    if (inv && inv.design) {
      const t = inv.design.t
      const title = [t.names, t.head].filter(Boolean).join(' · ') || inv.title
      const when = [t.date && new Date(t.date + 'T00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), t.venue].filter(Boolean).join(' · ')
      const tags = `<title>${esc(title)}</title><meta property="og:title" content="${esc(title)}"/><meta property="og:description" content="${esc(when || t.msg)}"/>`
        + (inv.og_url ? `<meta property="og:image" content="${esc(inv.og_url)}"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>` : '')
        + `<meta property="og:type" content="website"/><meta property="og:url" content="${esc(url.href)}"/><meta name="twitter:card" content="summary_large_image"/>`
      html = html.replace(/<title>.*?<\/title>/, '').replace('</head>', tags + '</head>')
    }
  } catch { /* fall back to the plain page */ }
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60' } })
}

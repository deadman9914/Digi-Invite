export const slugify = (s) => (s || 'invite').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28) + '-' + Math.random().toString(36).slice(2, 7)
export const fmtDate = (d) => (d ? new Date(d + 'T00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '')
export const fmtTime = (t) => (t ? new Date('1970-01-01T' + t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase() : '')
export const linkFor = (slug, token) => `${location.origin}/i/${slug}${token ? '?g=' + token : ''}`
export const waLink = (phone, text) => {
  const d = (phone || '').replace(/\D/g, '')
  return `https://wa.me/${d.length === 10 ? '91' + d : d}?text=${encodeURIComponent(text)}`
}
export const mapsLink = (t) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([t.venue, t.addr].filter(Boolean).join(', '))}`
export function icsFile(title, t) {
  const d = (t.date || '').replace(/-/g, ''), [h = '18', m = '00'] = (t.time || '18:00').split(':')
  const end = String((+h + 3) % 24).padStart(2, '0')
  return new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nSUMMARY:${title}\r\nDTSTART:${d}T${h}${m}00\r\nDTEND:${d}T${end}${m}00\r\nLOCATION:${[t.venue, t.addr].filter(Boolean).join(', ')}\r\nEND:VEVENT\r\nEND:VCALENDAR`], { type: 'text/calendar' })
}
export const saveBlob = (name, blob) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000) }

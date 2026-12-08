import { supabase } from './supabase'
const BUCKET = 'invite-media'

async function put(body, path, type, upsert = false) {
  const { error } = await supabase.storage.from(BUCKET).upload(path, body, { contentType: type, upsert, cacheControl: '31536000' })
  if (error) throw error
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

// shrinks the picture first (max 1600px, JPEG) so uploads are quick and cards load fast
export async function uploadPhoto(file, uid) {
  let bmp
  try { bmp = await createImageBitmap(file) } catch { throw new Error('That picture could not be read. Please use a JPG or PNG.') }
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), cv = document.createElement('canvas')
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k)
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height)
  const blob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.86))
  return put(blob, `${uid}/photo-${Date.now()}.jpg`, 'image/jpeg')
}
export async function uploadAudio(file, uid) {
  if (file.size > 8 * 1024 * 1024) throw new Error('Please choose a music file under 8 MB.')
  const ext = (file.name.split('.').pop() || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '')
  return put(file, `${uid}/music-${Date.now()}.${ext}`, file.type || 'audio/mpeg')
}
export const uploadOg = (blob, uid, id) => put(blob, `${uid}/og-${id}.jpg`, 'image/jpeg', true)

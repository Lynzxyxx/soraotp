import { uidFrom, rlast, rget } from '@/lib/admin'
export const dynamic = 'force-dynamic'
let cache = null, at = 0
const mask = n => (String(n || 'User').split(/[@ ]/)[0].slice(0, 3) || 'Use') + '***'
export async function GET(req) {
  try {
    await uidFrom(req)
    if (!cache || Date.now() - at > 30000) {
      const list = Object.values(await rlast('orders', 'createdAt', 30)).filter(o => o.status === 'success').sort((a, b) => b.createdAt - a.createdAt).slice(0, 10)
      cache = await Promise.all(list.map(async o => ({ name: mask(await rget('users/' + o.uid + '/name')), app: String(o.app || o.service || '').split(' - ')[0], at: o.createdAt })))
      at = Date.now()
    }
    return Response.json({ data: cache })
  } catch (e) { return Response.json({ error: e.message }, { status: 400 }) }
}

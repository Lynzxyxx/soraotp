import { rget, rupd, rtx, inc } from '@/lib/admin'
import { qrisStatus } from '@/lib/qris'
import { nOrderNew, nDepositNew, nDepositOk, nOrderOk, nOrderCancel, uOrderOk, uOrderCancel, uDepositOk } from '@/lib/notify'
export const notifyOrderNew = nOrderNew
export const notifyDeposit = nDepositNew
// Kredit saldo untuk deposit 'pending' tepat sekali (aman dari balapan webhook vs polling vs admin)
export async function creditDeposit(id, how = 'auto') {
  const d = await rget('deposits/' + id)
  if (!d) return false
  const r = await rtx('deposits/' + id + '/status', s => (s === null || s === 'pending' || s === 'expired' || s === 'failed' ? 'processing' : undefined))
  if (!r.committed) return false
  await rupd('users/' + d.uid, { saldo: inc(d.amount), deposit: inc(d.amount) })
  await rupd('deposits/' + id, { status: 'success', paidBy: how })
  await nDepositOk(d, id, how)
  if (d.tgChat) await uDepositOk(d, id, (await rget('users/' + d.uid))?.saldo)
  return true
}
// Cek ke buatqris (pakai transaction_id dari provider), kredit bila lunas.
// BuatQRIS membatasi frekuensi cek status, jadi dibatasi 1x per 15 detik per deposit (webhook boleh memaksa).
export async function settle(id, { force = false } = {}) {
  const d = await rget('deposits/' + id)
  if (!d) return null
  if (['pending', 'expired', 'failed'].includes(d.status) && (d.status === 'pending' || force)) {
    const claim = force || (await rtx('deposits/' + id + '/lastCheck', v => (!v || Date.now() - v > 20000 ? Date.now() : undefined))).committed
    if (claim) {
      let st = 'pending'
      try { st = await qrisStatus(d.trxId || id) }
      catch (e) {
        if (!/terlalu sering/i.test(e.message)) throw e
        const m = /dalam (\d+) detik/i.exec(e.message)
        if (force && m && Number(m[1]) <= 8) {
          await new Promise(r => setTimeout(r, (Number(m[1]) + 1) * 1000))
          st = await qrisStatus(d.trxId || id).catch(() => 'pending')
        }
      }
      if (st === 'success') await creditDeposit(id)
      else if (st !== 'pending') await rtx('deposits/' + id + '/status', s => (s === null || s === 'pending' ? st : undefined))
    }
  }
  return rget('deposits/' + id)
}
// Refund order tepat sekali
export async function refund(id, o) {
  const r = await rtx('orders/' + id + '/refunded', v => (v ? undefined : true))
  if (r.committed) await rupd('users/' + o.uid, { saldo: inc(o.price) })
}
// Ubah status order dari 'waiting' tepat sekali (aman dari balapan webhook vs polling) + kirim notifikasi
export async function finishOrder(id, o, state, code) {
  const r = await rtx('orders/' + id + '/status', s => (s === null || s === 'waiting' ? state : undefined))
  if (!r.committed) return false
  if (state === 'success') { await rupd('orders/' + id, { code: code ? String(code) : null }); await nOrderOk(o); await uOrderOk(o, code) }
  else { await refund(id, o); await nOrderCancel(o); await uOrderCancel(o) }
  return true
}

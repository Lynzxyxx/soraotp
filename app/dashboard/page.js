'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Shell, { useMe } from '@/components/Shell'
import Ic from '@/components/Ic'
import { rp } from '@/lib/firebase'
import { CONTACT as C, igUrl } from '@/lib/contact'
const TIPS = [['Beli nomor luar negeri, OTP tidak masuk?', 'Coba pakai VPN sesuai negara nomornya.'], ['OTP belum muncul?', 'Pesanan bisa dibatalkan setelah beberapa menit, saldo kembali.'], ['Jaga keamanan akun', 'Jangan bagikan password dan kode OTP akunmu.']]
const POP = [['WhatsApp', '#25d366'], ['Telegram', '#229ed9'], ['Instagram', '#d6336c'], ['TikTok', '#333a47'], ['Facebook', '#1877f2'], ['Google', '#ea4335'], ['Shopee', '#ee4d2d'], ['Twitter', '#536471']]
function Body() {
  const me = useMe(), [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % TIPS.length), 5000); return () => clearInterval(t) }, [])
  return <>
    <div className="hi"><h2>Selamat datang, {me.name || (me.email || '').split('@')[0]}</h2><p>{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}</p></div>
    <div className="balance"><span>Saldo kamu</span><b>{rp(me.saldo)}</b><Link className="w" href="/deposit">+ Top Up</Link><Link href="/riwayat-deposit">Riwayat</Link></div>
    <div className="quick">
      <Link href="/deposit"><Ic n="plus" />Top Up</Link><Link href="/beli"><Ic n="cart" />Beli Nomor</Link>
      <Link href="/riwayat"><Ic n="list" />Pesanan</Link><a href={igUrl(C.igCs)} target="_blank" rel="noreferrer"><Ic n="help" />Bantuan</a>
    </div>
    <h3 className="pop-h">Platform terpopuler</h3>
    <div className="popg">{POP.map(([n, c], k) => <Link key={n} href={'/beli?app=' + n} style={{ animationDelay: k * 70 + 'ms' }}><i style={{ background: c }}>{n.slice(0, 2)}</i>{n}</Link>)}</div>
    <div className="tip"><small>INFO</small><b>{TIPS[i][0]}</b><p>{TIPS[i][1]}</p>{TIPS.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}</div>
  </>
}
export default function P() { return <Shell><Body /></Shell> }

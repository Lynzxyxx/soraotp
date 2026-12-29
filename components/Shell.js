'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { ref, onValue, set } from 'firebase/database'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import BuyFeed from '@/components/BuyFeed'
import { auth, db, rp } from '@/lib/firebase'
const Ctx = createContext(null)
export const useMe = () => useContext(Ctx)
const Top = ({ saldo }) => <div className="top"><div className="brand"><img src="/logo-sm.webp" alt="" width="28" height="28" />Sora<span>OTP</span></div>
  {saldo == null ? <span style={{ width: 40 }} /> : <Link className="bal" href="/deposit">{rp(saldo)}</Link>}</div>
export default function Shell({ children }) {
  const r = useRouter(), path = usePathname()
  const [me, setMe] = useState(null), [err, setErr] = useState('')
  useEffect(() => {
    let off = () => {}
    const un = onAuthStateChanged(auth, u => {
      off(); if (!u) return r.replace('/login')
      try { const c = localStorage.getItem('sora_me_' + u.uid); if (c) setMe(JSON.parse(c)) } catch {}
      off = onValue(ref(db, 'users/' + u.uid), s => {
        const v = s.val()
        if (v) { const m = { uid: u.uid, ...v }; setMe(m); setErr(''); try { localStorage.setItem('sora_me_' + u.uid, JSON.stringify(m)) } catch {} }
        else set(ref(db, 'users/' + u.uid), { name: (u.email || '').split('@')[0], email: u.email, wa: '', saldo: 0, deposit: 0, pembelian: 0, createdAt: Date.now() }).catch(e => setErr(e.message))
      }, e => setErr(e.message))
    })
    return () => { un(); off() }
  }, [])
  const out = () => { try { localStorage.removeItem('sora_me_' + (me?.uid || auth.currentUser?.uid)) } catch {} signOut(auth) }
  if (!me) return <><Top />
    <main className="wrap">{err
      ? <div className="card"><b>Gagal memuat data</b><p className="mut mono">{err}</p><button className="btn" onClick={() => location.reload()}>Coba lagi</button> <button className="btn d" onClick={out}>Logout</button></div>
      : <><div className="sk" style={{ height: 120 }} /><div className="sk" style={{ height: 70 }} /><div className="sk" style={{ height: 70 }} /></>}</main></>
  if (me.blocked) return <p style={{ padding: 24 }}>Akun kamu diblokir. Hubungi admin. <button className="btn d" onClick={out}>Logout</button></p>
  return <Ctx.Provider value={me}>
    <Top saldo={me.saldo} />
    <BuyFeed />
    <main className="wrap">{children}</main>
    <div className="bnav">{[['/dashboard','Beranda'],['/riwayat','Riwayat'],['/beli','Beli'],['/deposit','Saldo'],['/profile','Akun']].map(([h, t]) => <Link key={h} href={h} className={(h === '/beli' ? 'mid ' : '') + (path === h ? 'on' : '')}>{t}</Link>)}</div>
    <footer>© 2026 <b>SoraOTP</b></footer>
  </Ctx.Provider>
}

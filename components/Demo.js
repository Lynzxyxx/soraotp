'use client'
import { useEffect, useState } from 'react'
const NUM = '+62 858 1234 5678', OTP = '493728', WORDS = ['Cepat', 'Otomatis', 'Aman', 'Mudah']
export function Word() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % WORDS.length), 2000); return () => clearInterval(t) }, [])
  return <em key={i} className="word">{WORDS[i]}</em>
}
// Simulasi alur beli: nomor muncul, saldo terpotong, lalu OTP masuk. Berulang tiap 9 detik.
export default function Demo() {
  const [t, setT] = useState(0)
  useEffect(() => { const x = setInterval(() => setT(n => (n + 1) % 90), 100); return () => clearInterval(x) }, [])
  const num = NUM.slice(0, Math.max(0, t - 5)), otp = OTP.slice(0, Math.max(0, Math.floor((t - 45) / 3)))
  const cut = Math.min(1, Math.max(0, (t - 25) / 15)), saldo = 100000 - Math.round(cut * 8500)
  return <div className="demo" aria-label="Contoh simulasi">
    <small className="cap">Contoh simulasi</small>
    <div className="mc"><small>WhatsApp · nomor</small><div className="nm">{num || 'Mencari nomor…'}</div></div>
    <div className={'mc' + (t > 25 ? ' pop' : ' dim')}><small>Saldo</small><div className="nm">Rp {saldo.toLocaleString('id-ID')}</div>{t > 25 && <span className="minus">- Rp 8.500</span>}</div>
    <div className={'mc' + (t > 45 ? ' pop' : ' dim')}><small>{otp.length === 6 ? 'OTP diterima ✓' : 'Menunggu OTP…'}</small><div className="cd">{otp.padEnd(6, '•')}</div></div>
  </div>
}

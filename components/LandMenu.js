'use client'
import { useState } from 'react'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'
import { Menu, Close } from '@/components/Icons'
const L = [['#', 'Beranda'], ['#fitur', 'Fitur'], ['#cara', 'Cara pakai'], ['/layanan', 'Harga'], ['#faq', 'FAQ']]
export default function LandMenu() {
  const [open, setOpen] = useState(false)
  return <>
    <button className="burger" aria-label="Menu" onClick={() => setOpen(true)}><Menu /></button>
    {open && <div className="drop">
      <button className="burger" style={{ alignSelf: 'flex-end' }} aria-label="Tutup" onClick={() => setOpen(false)}><Close /></button>
      {L.map(([h, t]) => <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      <div className="foot"><ThemeToggle /><span style={{ flex: 1 }} /><Link href="/login">Masuk</Link><Link className="btn" href="/login">Daftar</Link></div>
    </div>}
  </>
}

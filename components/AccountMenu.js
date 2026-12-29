'use client'
import Link from 'next/link'
import { signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useMe } from '@/components/Shell'
import ThemeToggle from '@/components/ThemeToggle'
const MENU = [['/riwayat-deposit', 'Riwayat Deposit'], ['/layanan', 'Layanan & Harga'], ['/tutorial', 'Tutorial'], ['/syarat', 'Syarat & Ketentuan']]
export default function AccountMenu() {
  const me = useMe()
  const out = () => { try { localStorage.removeItem('sora_me_' + me.uid) } catch {} signOut(auth) }
  return <div className="card">
    {[...MENU, ...(me.role === 'owner' ? [['/admin/soraotp', 'Admin Panel']] : [])].map(([h, t]) => <Link key={h} href={h} className="item"><span>{t}</span><span className="mut">›</span></Link>)}
    <div className="item"><span>Mode gelap / terang</span><ThemeToggle /></div>
    <button className="btn r" style={{ width: '100%', marginTop: 8 }} onClick={out}>Logout</button>
  </div>
}

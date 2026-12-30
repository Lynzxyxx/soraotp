import Link from 'next/link'
import Ic from '@/components/Ic'
const NAV = [['/dashboard', 'Beranda', 'home'], ['/deposit', 'Saldo', 'wallet'], ['/beli', 'Beli', 'cart'], ['/riwayat', 'Pesanan', 'list'], ['/profile', 'Akun', 'user']]
export default function BottomNav({ path }) {
  return <div className="bnav">{NAV.map(([h, t, i]) => <Link key={h} href={h} aria-label={t} className={(h === '/beli' ? 'mid ' : '') + (path === h ? 'on' : '')}><Ic n={i} /><span>{t}</span></Link>)}</div>
}

'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Shell, { useMe } from '@/components/Shell'
import BuyFlow from '@/components/BuyFlow'
import { api, rp } from '@/lib/firebase'
function Body() {
  const me = useMe(), r = useRouter()
  async function buy(x) { const { id } = await api('/api/order', { method: 'POST', body: JSON.stringify(x) }); r.push('/pembelian/' + id) }
  return <>
    <div className="balance"><div><span className="mut">Saldo @{(me.email || '').split('@')[0]}</span><b>{rp(me.saldo)}</b><Link className="btn d" href="/deposit">+ Isi saldo</Link></div><div className="coin" aria-hidden="true">Rp</div></div>
    <h2 className="pt">Pilih Aplikasi</h2>
    <BuyFlow onBuy={buy} />
  </>
}
export default function P() { return <Shell><Body /></Shell> }

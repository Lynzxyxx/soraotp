'use client'
import { useEffect, useState } from 'react'
import { api, ago } from '@/lib/firebase'
// Notifikasi pembelian asli (nama disamarkan), muncul bergantian di kanan atas
export default function BuyFeed() {
  const [list, setList] = useState([]), [i, setI] = useState(0), [on, setOn] = useState(false)
  useEffect(() => {
    const load = () => api('/api/feed').then(j => setList(j.data || [])).catch(() => {})
    load(); const t = setInterval(load, 60000); return () => clearInterval(t)
  }, [])
  useEffect(() => {
    if (!list.length) return
    const show = setTimeout(() => setOn(true), 1500), hide = setTimeout(() => setOn(false), 6500), next = setTimeout(() => setI(n => n + 1), 12000)
    return () => { clearTimeout(show); clearTimeout(hide); clearTimeout(next) }
  }, [i, list.length])
  const x = list[i % (list.length || 1)]
  if (!x) return null
  return <div className={'feed' + (on ? ' on' : '')} role="status"><b>{x.name}</b> - {x.app} - {ago(x.at)}</div>
}

'use client'
import { useEffect } from 'react'
// Elemen muncul halus saat digulir
export default function Reveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target) } }), { threshold: .15 })
    document.querySelectorAll('.sec>h2,.fg>div,.steps>div,.apps3>div,.faq>details,.final').forEach(el => { el.classList.add('rv'); o.observe(el) })
    return () => o.disconnect()
  }, [])
  return null
}

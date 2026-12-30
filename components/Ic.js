const D = {
  home: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', wallet: 'M3 7h18v13H3zM3 7l13-4v4M16 14h2', cart: 'M3 4h2l2.5 11h11L21 7H6M9 20h.01M18 20h.01',
  list: 'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01', user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 8 0 0 1 16 0', plus: 'M12 5v14M5 12h14',
  help: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3z',
}
export default function Ic({ n }) { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={D[n]} /></svg> }

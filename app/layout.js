import './globals.css'
export const metadata = { title: 'SoraOTP', description: 'Nomor virtual untuk menerima kode OTP' }
export default function L({ children }) {
  return <html lang="id" data-theme="dark" suppressHydrationWarning><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" />
    <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('sora_theme')||(location.pathname==='/'?'light':'dark')}catch(e){}" }} /></head><body>{children}</body></html>
}

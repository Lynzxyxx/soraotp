import './globals.css'
export const metadata = { title: 'SoraOTP', description: 'Nomor virtual untuk menerima kode OTP' }
export default function L({ children }) {
  return <html lang="id" data-theme="light" suppressHydrationWarning><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />
    <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('sora_theme')||'light'}catch(e){}" }} /></head><body>{children}</body></html>
}

import Link from 'next/link'
import { CONTACT as C, igUrl } from '@/lib/contact'
export const metadata = { title: 'Kebijakan Privasi - SoraOTP' }
export default function Privasi() {
  return <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 18px 60px', lineHeight: 1.7 }}>
    <Link href="/">← Kembali ke beranda</Link>
    <h1>Kebijakan Privasi</h1>
    <h3>Data yang kami simpan</h3>
    <p>Nama, email, nomor WhatsApp, saldo, riwayat deposit dan pesanan, termasuk nomor virtual dan kode OTP yang diterima.</p>
    <h3>Penggunaan data</h3>
    <p>Data dipakai untuk menjalankan akun, memproses pembayaran dan pesanan, memberi bantuan, serta mencegah penyalahgunaan. Admin dapat melihat data akun dan transaksi. Kami tidak menjual datamu.</p>
    <h3>Pihak ketiga</h3>
    <p>Layanan ini memakai Google Firebase (akun dan database), Vercel (hosting), BuatQRIS (pembayaran), NusaOTP (nomor virtual), Resend (email verifikasi), dan Telegram (notifikasi ke admin serta bot).</p>
    <h3>Notifikasi pembelian</h3>
    <p>Pembelian yang berhasil dapat ditampilkan kepada pengguna lain dengan nama yang disamarkan, beserta nama aplikasi dan waktunya.</p>
    <h3>Permintaan data</h3>
    <p>Untuk memperbaiki atau menghapus data, hubungi CS di Instagram <a href={igUrl(C.igCs)}>@{C.igCs}</a>.</p>
    <h2>Larangan keras meniru</h2>
    <p>Dilarang menyalin, menjiplak, atau memakai ulang nama SoraOTP, logo, tulisan, gambar, kode program, serta tampilan khas website ini tanpa izin tertulis dari pemilik. Pelanggaran dapat dilaporkan dan ditindak sesuai hukum yang berlaku.</p>
  </div>
}

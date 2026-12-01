# LISTVIPDELHAS — Website VIP + Admin Panel

- Website publik: `/` (lobby 5-slot, pricelist berwarna, cek sisa VIP, daftar VIP)
- Halaman per paket: `/mabar`, `/akun`, `/permanen` (VIP Permanen bertema emas / Hall of Fame). Tiap halaman punya kotak cek sisa sendiri.
- Suara klik "blub blub" di semua halaman (tombol 🔊 pojok kanan bawah untuk mute)
- Admin panel: `/admin` (login, kelola VIP, harga, status live)
- Backend: Netlify Function (`netlify/functions/api.mjs`) + Netlify Blobs (data tersimpan di Netlify, tanpa database lain, gratis)

## Cara deploy ke site Netlify kamu

Drag & drop folder TIDAK cukup, karena backend butuh proses build. Pilih salah satu:

**A. Lewat GitHub (paling gampang untuk update seterusnya)**
1. Upload isi folder ini ke repo GitHub baru (jangan upload `node_modules`).
2. Di Netlify: Add new site → Import from Git → pilih repo. Setting build biarkan default (sudah diatur di `netlify.toml`).
3. Untuk menggantikan site lama `listvip-delhas`, hubungkan repo ini ke site tersebut: Site configuration → Build & deploy → Link repository.

**B. Lewat Netlify CLI**
```
npm i -g netlify-cli
cd folder-ini
netlify login
netlify link        # pilih site listvip-delhas
netlify deploy --prod
```

## Login admin
Buka `/admin`. Username `delhas`. Password disimpan hanya sebagai hash di `netlify/functions/api.mjs` (SALT dan HASH). Environment variable ADMIN_USER / ADMIN_PASSWORD tidak dipakai.

Ganti password: jalankan `node hash.mjs PASSWORD_BARU`, salin SALT dan HASH hasilnya ke `api.mjs`, lalu deploy ulang.

## Fitur admin
- Tambah / edit / hapus VIP, pilih paket (VIP Mabar, VIP Akun, Request Agent, Challenge, VIP Permanen)
- Tombol cepat −1 (pakai game), +1, +4 (top-up), plus riwayat tiap VIP
- Tab Harga: edit tiap kartu pricelist (warna tema, badge, harga, promo, fitur, tombol/link order), urutkan dengan tombol ↑ ↓
- Tab Lobby: atur 5 slot party (host + 4 pemain), isi cepat dari daftar VIP, tips banner, tombol gabung
- Toggle status LIVE, pengumuman, username TikTok (tab Pengaturan)
- Login dibatasi: 5x salah → diblokir 10 menit per IP; sesi login 12 jam

## Keamanan singkat
- Halaman publik hanya menampilkan username, paket, dan sisa game. Catatan admin & riwayat tidak pernah dikirim ke publik.
- Semua aksi admin divalidasi di server dengan token bertanda tangan (HMAC).

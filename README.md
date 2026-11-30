# Portofolio — Mohamad Sirojul Munir

Portofolio pribadi Mohamad Sirojul Munir — Asisten Lapangan, PA Pimpinan, dan
Supervisor. Dibangun dengan React + Vite + Tailwind CSS + Framer Motion.

> "Satu janji saya: lapangan tetap beres saat pimpinan tidak ada."

## Menjalankan di komputer sendiri (VS Code)

Pastikan sudah terpasang [Node.js](https://nodejs.org/) versi 18 atau lebih baru.

```bash
# 1. Masuk ke folder proyek
cd portofolio-munn

# 2. Instal dependensi (sekali saja)
npm install

# 3. Jalankan di mode pengembangan
npm run dev
```

Buka tautan yang tampil di terminal (biasanya `http://localhost:5173`).

Perintah lain:

```bash
npm run build    # build untuk produksi (hasilnya di folder dist/)
npm run preview  # melihat hasil build secara lokal
npm run lint     # memeriksa kode dengan ESLint
```

## Deploy ke Netlify

### Cara 1 — dari GitHub (disarankan)

1. Push repo ini ke GitHub.
2. Di [Netlify](https://app.netlify.com/), pilih **Add new site → Import an
   existing project** dan hubungkan repo GitHub ini.
3. Isi pengaturan build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Klik **Deploy**. Setiap push baru ke branch utama akan otomatis di-deploy
   ulang oleh Netlify.

### Cara 2 — seret folder hasil build

```bash
npm run build
```

Seret folder `dist/` ke [Netlify Drop](https://app.netlify.com/drop).

## Struktur proyek

```text
portofolio-munn/
├── index.html                  # judul & meta halaman
├── package.json                # dependensi & script npm
├── vite.config.js              # konfigurasi Vite
├── tailwind.config.js          # tema Tailwind (dark mode + warna emas)
├── postcss.config.js           # konfigurasi PostCSS
├── public/
│   ├── favicon.svg             # ikon "M" emas
│   └── cv-mohamad-sirojul-munir.pdf  # CV yang bisa diunduh
└── src/
    ├── main.jsx                # titik masuk React
    ├── index.css               # direktif Tailwind
    ├── App.jsx                 # seluruh isi portofolio (data + tampilan)
    └── assets/
        └── munn.jpg            # foto profil
```

Semua teks dan data portofolio ada di `src/App.jsx` bagian atas
(`profile`, `stats`, `skills`, `experience`, dan seterusnya) — ubah di sana
kalau ada data yang berubah.

## Fitur

- Dark mode default (tombol matahari/bulan di navbar, tersimpan di browser)
- Animasi muncul saat scroll (Framer Motion `whileInView`)
- Command palette dengan `Ctrl/⌘ + K`
- Klik foto profil untuk memperbesar
- Tombol unduh CV (PDF) dan chat WhatsApp
- Responsif untuk HP dan desktop

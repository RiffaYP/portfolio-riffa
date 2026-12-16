# Portofolio Pribadi — Riffa Yudika Permana

Website portofolio pribadi untuk menampilkan profil, keahlian teknis, proyek perangkat lunak, pengalaman organisasi, riwayat pendidikan, dan informasi kontak **Riffa Yudika Permana** (Mahasiswa Teknik Informatika Universitas Lampung).

## Fitur Utama

- **Profil & Terminal Visual**: Bagian hero dengan ringkasan profil dalam format objek JavaScript interaktif dan tautan langsung ke CV (`PDF`) serta GitHub.
- **Keahlian & Kompetensi Terstruktur**: Pengelompokan bahasa pemrograman, framework & library, kompetensi mata kuliah, serta tools & lingkungan kerja.
- **Filter Proyek Berdasarkan Kategori**: Menampilkan proyek Web, Game, dan Tools dengan akses terpisah untuk demo langsung, repositori GitHub, dan video demo.
- **Timeline Pengalaman & Riwayat Pendidikan**: Menyajikan pengalaman kepanitiaan/pelatihan serta latar belakang pendidikan secara responsif.
- **Kontak Cepat**: Salin alamat email ke clipboard dan kirim pesan langsung melalui `mailto:`.

## Tech Stack

- **React 19**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**

## Struktur Direktori

```text
├── public/
│   ├── favicon.svg
│   ├── profile-riffa.jpeg
│   └── Riffa Yudika Permana_CV.pdf
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectIllustration.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolio.js
│   ├── utils/
│   │   └── scroll.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── index.html
```

## Menjalankan Secara Lokal

```bash
# Install dependencies
npm install

# Jalankan server development
npm run dev

# Build untuk produksi
npm run build

# Cek kualitas kode dengan ESLint
npm run lint
```

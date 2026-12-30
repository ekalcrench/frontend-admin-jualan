# Pengembangan dan Deployment

## Prasyarat

- Node.js (README proyek merekomendasikan versi 20 atau lebih baru).
- npm atau yarn; repository menyediakan `package-lock.json`, sehingga npm menjadi pilihan instalasi yang sesuai.
- Backend API yang dapat dijangkau oleh aplikasi untuk menguji alur bisnis.
- Untuk cetak struk, aplikasi Cleanter lokal yang menyediakan bridge pada port `9100`.

## Menjalankan secara lokal

```powershell
npm install
npm run dev
```

Vite menampilkan URL development server di terminal. Konfigurasi API lokal menggunakan environment variable `VITE_API_BASE_URL`; gunakan alamat backend milik environment yang sedang dipakai dan jangan menyimpan credential di dokumentasi atau source.

## Pemeriksaan build

```powershell
npm run build
```

Script menjalankan pemeriksaan TypeScript (`tsc`) lalu build produksi Vite. Untuk melihat hasil build secara lokal:

```powershell
npm run preview
```

`package.json` saat ini tidak mendefinisikan script test atau lint.

## Konfigurasi

| Variable | Fungsi |
|---|---|
| `VITE_API_BASE_URL` | Base URL backend API yang digunakan `apiClient`; nilai dipasok ke bundle Vite saat build. |

File `.env.development` dan `.env.production` ada di repository. Sebelum menjalankan build untuk environment lain, pastikan nilai base URL menunjuk endpoint yang benar. Jangan menyalin nilai environment lokal atau informasi jaringan ke dokumentasi publik.

## Build container

`Dockerfile` menggunakan dua tahap:

1. Tahap builder menggunakan Node.js Alpine, menyalin manifest dependency, menjalankan `npm ci`, menyalin source, lalu menjalankan `npm run build`.
2. Tahap runtime menggunakan Nginx Alpine dan menyalin hasil `dist` ke web root Nginx.

Konfigurasi Nginx:

- mendengarkan port 80;
- mengaktifkan fallback SPA ke `index.html`;
- mengaktifkan gzip;
- memberi cache panjang pada aset statis yang cocok dengan aturan regex.

Tidak ada konfigurasi proxy API di `nginx.conf`. Jika aplikasi memakai base URL `/api`, routing tersebut harus disediakan oleh gateway, ingress, reverse proxy, atau backend deployment terpisah.

## Catatan operasional

- File build Vite berada di `dist/`; direktori ini adalah output build, bukan source dokumentasi.
- `VITE_API_BASE_URL` adalah konfigurasi build-time Vite. Ubah konfigurasi sebelum build untuk mengganti target API.
- Browser harus dapat mengakses API dan menangani kebijakan CORS yang sesuai.
- Browser yang mencetak struk juga harus dapat mengakses Cleanter lokal pada `localhost:9100`.
- Pastikan aturan cache aset Nginx sesuai strategi cache dan release; nama aset bundle Vite umumnya memiliki hash.

## Struktur ringkas

```text
src/
  components/   komponen UI bersama
  config/       konfigurasi Axios client
  constants/    endpoint, route, enum, dan konstanta domain
  hooks/        hooks lintas fitur
  layouts/      layout aplikasi dan proteksi route
  pages/        halaman aplikasi
  services/     API, query, dan mutation tiap domain
  store/        state client Zustand
  theme/        konfigurasi tema MUI
  types/        kontrak tipe frontend
  utils/        helper dan formatter
```

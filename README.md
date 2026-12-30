# Admin Jualan

Admin Jualan adalah aplikasi frontend untuk mengelola operasional UMKM dalam konteks organisasi. Aplikasi mencakup dashboard, penjualan, belanja/pembelian, arus kas, produk dan variasi, inventaris, produksi, serta pengguna dan profil UMKM.

## Isi proyek secara ringkas

- **Autentikasi dan organisasi** — login, registrasi, verifikasi OTP, dan pemilihan organisasi.
- **Operasional** — pencatatan penjualan dengan jenis `DELIVERY`, `TAKEAWAY`, dan `DINE_IN`; purchase; arus kas; serta produksi inventaris.
- **Katalog dan stok** — pengelolaan produk, bahan produk, modifier/add-on, inventory item, lot, dan riwayat transaksi inventaris.
- **Administrasi** — pengelolaan keanggotaan organisasi, akun user, dan profil UMKM.
- **Integrasi** — REST API backend melalui Axios dan pencetakan struk melalui aplikasi Cleanter lokal.

Data bisnis dan aturan final ditangani backend. Repository ini berisi aplikasi frontend.

Dokumentasi lebih lengkap:

- [Indeks dokumentasi](docs/README.md)
- [Daftar halaman dan navigasi](docs/halaman.md)
- [Dokumentasi inti setiap halaman](docs/pages/README.md)
- [Layanan dan API](docs/layanan-dan-api.md)
- [Alur bisnis](docs/alur-bisnis.md)

## Teknologi

| Area | Teknologi |
|---|---|
| Bahasa dan UI | TypeScript, React 19 |
| Development dan build | Vite |
| Komponen UI dan tema | Material UI, Emotion |
| Routing | React Router DOM |
| HTTP API | Axios |
| Cache/server state | TanStack Query |
| Client state | Zustand |
| Form dan validasi | React Hook Form, Zod, `@hookform/resolvers` |
| Tabel dan grafik | Material React Table, MUI X Data Grid, Recharts |
| Notifikasi dan tanggal | Sonner, Day.js, MUI Date Pickers |
| Web server production | Nginx di dalam Docker |

## Struktur proyek

```text
.
├── docs/                 Dokumentasi aplikasi
├── src/
│   ├── components/       Komponen UI bersama
│   ├── config/           Konfigurasi client API
│   ├── constants/        Route, endpoint, enum, dan konstanta
│   ├── hooks/            React hooks lintas fitur
│   ├── layouts/          Layout aplikasi, sidebar, dan route guard
│   ├── pages/            Halaman berdasarkan domain/route
│   ├── services/         API, query, dan mutation tiap domain
│   ├── store/            State client dengan Zustand
│   ├── styled/           Komponen tampilan bersama
│   ├── theme/            Tema Material UI
│   ├── types/            Tipe domain dan kontrak API frontend
│   └── utils/            Helper format, API, tabel, dan lainnya
├── Dockerfile            Build multi-stage dan image Nginx
├── nginx.conf            Konfigurasi web server dan fallback SPA
├── package.json          Dependency dan script npm
└── vite.config.ts        Konfigurasi Vite
```

## Persiapan development

### Prasyarat

- Node.js yang kompatibel dengan versi Vite proyek; Dockerfile menggunakan Node.js `24.18.0`.
- npm.
- Backend API yang dapat diakses dari browser.
- Untuk mencetak struk, aplikasi Cleanter harus berjalan di perangkat lokal.

### Install dependency

```powershell
npm ci
```

`npm ci` memasang dependency sesuai `package-lock.json`.

### Jalankan development server

```powershell
npm run dev
```

Buka URL yang ditampilkan Vite di terminal. Base URL backend dikonfigurasi dengan `VITE_API_BASE_URL` melalui file environment Vite atau environment shell. Nilai tersebut dimasukkan saat development/build; jangan menaruh credential rahasia di variable `VITE_*` karena nilainya tersedia pada bundle browser.

## Build dan jalankan mode production

### Build lokal

```powershell
npm run build
```

Script ini menjalankan pemeriksaan TypeScript (`tsc`) lalu membuat production build dengan Vite. Hasil statis berada di `dist/`.

Untuk melihat hasil build secara lokal:

```powershell
npm run preview
```

`preview` ditujukan untuk memeriksa hasil build, bukan sebagai web server production.

### Jalankan dengan Docker

Dockerfile menjalankan `npm ci` dan `npm run build` di tahap Node.js, kemudian menyalin `dist/` ke image Nginx. Nginx mendengarkan pada port `80`.

```powershell
docker build -t admin-jualan-frontend .
docker run --rm -p 8080:80 admin-jualan-frontend
```

Setelah container berjalan, buka `http://localhost:8080`.

### Konfigurasi API di production

Atur `VITE_API_BASE_URL` sebelum proses `npm run build` atau `docker build`, karena Vite menyematkan nilainya ke bundle. Ganti konfigurasi environment untuk deployment yang sesuai; jangan commit alamat jaringan lokal atau credential.

`nginx.conf` menangani fallback route SPA ke `index.html`, tetapi tidak mengatur proxy untuk `/api`. Jika frontend menggunakan base URL relatif seperti `/api`, reverse proxy/gateway yang meneruskan request ke backend harus dikonfigurasi di infrastruktur deployment.

## Script npm

| Script | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan development server Vite |
| `npm run build` | Type-check TypeScript dan membuat build production |
| `npm run preview` | Menyajikan hasil build untuk pemeriksaan lokal |

Saat ini `package.json` belum menyediakan script test atau lint.

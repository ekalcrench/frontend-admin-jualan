# Arsitektur dan Teknologi

## Ringkasan

Admin Jualan adalah single-page application (SPA) berbasis React dan TypeScript. Browser merender halaman dan berkomunikasi dengan backend melalui REST API menggunakan Axios. Aplikasi tidak menyimpan data bisnis sebagai database di frontend; data utama berasal dari backend dan dikelola di sisi klien dengan TanStack Query.

## Teknologi utama

| Area | Teknologi / implementasi |
|---|---|
| UI | React 19, Material UI, Emotion |
| Bahasa | TypeScript |
| Bundler dan development server | Vite |
| Routing | React Router DOM |
| HTTP | Axios dengan satu `apiClient` |
| Server state | TanStack Query |
| Client state | Zustand |
| Form | React Hook Form, Zod, `@hookform/resolvers` |
| Tabel | Material React Table dan MUI X Data Grid |
| Grafik | Recharts |
| Tanggal | Day.js dan komponen date picker MUI |
| Notifikasi | Sonner |
| Cetak struk | service browser ke aplikasi lokal Cleanter di `localhost:9100` |
| Serving produksi | build statis Vite yang disajikan Nginx di image Docker |

## Susunan source

| Direktori | Tanggung jawab |
|---|---|
| `src/pages/` | Halaman berdasarkan domain/route, termasuk form dan hooks khusus halaman |
| `src/layouts/` | Layout global, layout admin dengan sidebar, serta route guard |
| `src/services/` | Fungsi HTTP, query, mutation, dan query key per domain |
| `src/components/` | Komponen bersama seperti tabel, form drawer, input, modal, dan sidebar |
| `src/store/` | Zustand stores untuk sesi autentikasi, konfirmasi, dan sidebar mobile |
| `src/types/` | Tipe kontrak API dan model frontend |
| `src/constants/` | Route, endpoint, label, enum, aturan tabel, dan nilai tetap |
| `src/utils/` | Helper format angka, mata uang, tanggal, gambar, tabel, dan error API |
| `src/config/` | Konfigurasi client API |
| `src/theme/` dan `src/styled/` | Tema serta komponen tampilan bersama |

## Siklus aplikasi dan routing

`src/main.tsx` memasang React ke elemen `root`, lalu memuat `App`. `App` menyediakan tema MUI, `QueryClientProvider`, `BrowserRouter`, dan `AppLayout`.

`RouteLayout` mengelompokkan route menjadi:

1. **Guest route**: `/login`, `/register`, dan `/register/verify`. Jika access token tersedia, pengguna diarahkan ke dashboard jika organisasi sudah dipilih, atau kembali ke login jika belum.
2. **Protected route**: memerlukan access token. Tanpa token, pengguna diarahkan ke `/login`.
3. **Organization route**: halaman administrasi memerlukan organisasi aktif. Jika belum ada, pengguna diarahkan ke `/select-organizations`.
4. Root `/` mengarahkan ke `/dashboard`. Route yang tidak dikenal di dalam kelompok terproteksi diarahkan ke `/users`.

`AdminLayout` menampilkan sidebar dan area konten. `AppLayout` menyediakan loading fallback, notifikasi global, modal konfirmasi, dan error boundary.

## Autentikasi dan konteks organisasi

- `useAuthStore` menyimpan `accessToken`, user, dan organisasi aktif di Zustand dengan middleware `persist`; nama storage key adalah `admin-jualan-auth`.
- Setelah login user, aplikasi mengambil daftar organisasi yang dapat diakses.
- Jika hanya ada satu organisasi, aplikasi langsung meminta token konteks organisasi. Jika ada lebih dari satu, pengguna memilih organisasi di `/select-organizations`.
- Token dari login organisasi disimpan sebagai access token aktif dan digunakan untuk request selanjutnya.
- Logout menghapus data autentikasi lokal. Jika backend merespons unauthorized (HTTP 401 atau bentuk error yang dikenali), interceptor Axios menjalankan logout dan mengarahkan browser ke `/login`.

Route guard di frontend memeriksa keberadaan token dan organisasi. Hak role pada sebagian besar menu dipakai untuk menentukan visibilitas navigasi; validasi otorisasi request tetap harus dilakukan backend.

## Data dan state

- Setiap domain service memiliki query keys untuk memisahkan cache berdasarkan resource dan parameter.
- Query digunakan untuk membaca daftar, detail, options, ringkasan, dan data laporan.
- Mutation menggunakan TanStack Query; setelah perubahan berhasil, cache yang berkaitan di-invalidate atau detail hasil mutation diperbarui. Contohnya, perubahan penjualan menyegarkan data order, produk, inventaris, lot, dan transaksi inventaris.
- Zustand digunakan untuk state lintas komponen di browser. React Hook Form dan Zod mengelola state serta validasi form di UI.
- Banyak daftar menggunakan pagination, sorting, pencarian, filter status, atau rentang tanggal melalui payload query.

## Integrasi eksternal

1. **Backend API**: URL dasar berasal dari `VITE_API_BASE_URL`. Request bisnis dibuat melalui `src/config/api.ts` dan endpoint di `src/constants/api.ts`.
2. **Cleanter thermal printer bridge**: `src/services/printer/printer.service.ts` memanggil `http://localhost:9100/health` dan `/print`. Fitur cetak membutuhkan aplikasi Cleanter yang berjalan di komputer pengguna.
3. **Penyajian web**: Nginx menyajikan file statis dari hasil build dan mengarahkan route SPA yang tidak cocok dengan file ke `index.html`.

Konfigurasi Nginx yang ada tidak mendefinisikan proxy `/api`; deployment dengan `VITE_API_BASE_URL` relatif (misalnya `/api`) membutuhkan routing API/proxy yang disediakan oleh infrastruktur di luar konfigurasi tersebut.

## Diagram komponen sederhana

```mermaid
flowchart LR
    Browser[Browser / React SPA]
    Router[React Router]
    Pages[Pages dan komponen UI]
    Query[TanStack Query]
    Store[Zustand]
    Client[Axios apiClient]
    Backend[Backend API]
    Printer[Cleanter lokal]
    Browser --> Router
    Router --> Pages
    Pages --> Query
    Pages --> Store
    Query --> Client
    Client --> Backend
    Pages --> Printer
```

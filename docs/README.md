# Dokumentasi Admin Jualan

Dokumentasi ini merangkum aplikasi frontend Admin Jualan berdasarkan implementasi di `src/`. Aplikasi menyediakan panel administrasi untuk melihat performa usaha serta mengelola penjualan, produk, inventaris, transaksi, dan pengguna organisasi.

## Daftar dokumentasi

- [Arsitektur dan teknologi](arsitektur.md) — struktur frontend, routing, autentikasi, state, serta integrasi.
- [Halaman dan navigasi](halaman.md) — seluruh route, fungsi halaman, dan akses navigasi yang dikonfigurasi.
- [Dokumentasi inti setiap halaman](pages/README.md) — penjelasan ringkas per route di aplikasi.
- [Layanan dan API](layanan-dan-api.md) — pembagian service, pola request, kelompok endpoint, serta penanganan error.
- [Alur bisnis](alur-bisnis.md) — entitas domain, proses utama, aturan bisnis yang terlihat, dan sequence diagram.
- [Model domain](model-domain.md) — ringkasan entitas dan relasi berdasarkan tipe respons frontend.
- [Pengembangan dan deployment](pengembangan-dan-deployment.md) — kebutuhan lokal, perintah npm, konfigurasi, dan proses container.

## Batas cakupan

Repository ini berisi aplikasi frontend. Keputusan dan validasi final, persistensi data, kalkulasi server, serta kontrol akses API dijalankan oleh backend yang diakses melalui HTTP API. Dokumentasi tidak menyimpulkan detail backend yang tidak tercermin pada kontrak dan perilaku frontend.

## Istilah

Istilah teknis dan operasi yang digunakan di kode seperti `create`, `update`, `edit`, `delete`, `query`, `mutation`, `draft`, dan `finalize` dipertahankan sebagaimana adanya. Status domain seperti `PAID`, `UNPAID`, `DRAFT`, dan `FINALIZED` juga ditulis sesuai nilai kode.

## Sumber utama

- Route: `src/constants/path.ts` dan `src/layouts/RouteLayout.tsx`
- Menu dan aturan tampil navigasi: `src/components/sidebar/components/sidebar-content/SidebarContent.constants.tsx`
- HTTP endpoint: `src/constants/api.ts`
- Service: `src/services/`
- Tipe domain: `src/types/`

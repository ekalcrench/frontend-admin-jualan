# Halaman dan Navigasi

Daftar berikut mengikuti route di `src/layouts/RouteLayout.tsx`. Label tampilan dapat berbeda sedikit dari nama route.

## Autentikasi dan pemilihan organisasi

| Route | Halaman | Fungsi |
|---|---|---|
| `/login` | Login | Mengirim email dan password untuk login. Setelah berhasil, aplikasi mendapatkan organisasi user dan meneruskan user ke pemilihan organisasi atau langsung masuk jika hanya ada satu organisasi. |
| `/register` | Register | Mengirim data pendaftaran user baru. |
| `/register/verify` | Verifikasi registrasi | Mengirim kode OTP dan mendukung pengiriman ulang OTP sesuai alur autentikasi. |
| `/select-organizations` | Pilih organisasi | Memuat organisasi milik user, meminta token untuk organisasi yang dipilih, lalu membuka dashboard. |

Route autentikasi hanya ditujukan untuk guest. Pengguna yang sudah memiliki konteks login tidak dapat tetap berada di halaman guest.

## Halaman dalam organisasi

Seluruh halaman berikut dilindungi oleh route token dan organisasi aktif, dan ditampilkan dalam `AdminLayout`.

| Route | Halaman / menu | Fungsi dan operasi penting |
|---|---|---|
| `/dashboard` | Dashboard | Ringkasan performa usaha berdasarkan rentang tanggal: KPI penjualan, tren, produk teratas, arus kas, nilai aset inventaris, stok terendah, dan order terbaru. |
| `/sales` | Penjualan | Mencari dan memfilter order, membuat/edit/delete order, mengubah status menjadi `PAID`, serta mencetak struk bila bridge printer tersedia. Jenis order: `DELIVERY`, `TAKEAWAY`, dan `DINE_IN`. |
| `/purchases` | Belanja | Membuat dan mengelola pembelian berstatus `DRAFT` atau `FINALIZED`; data baris pembelian memuat barang, jumlah, ukuran kemasan, biaya, tanggal diterima, dan tanggal kedaluwarsa. |
| `/cash-flows` | Arus Kas | Melihat balance dan arus kas menurut tanggal serta membuat, edit, atau delete transaksi yang dapat dikelola dari halaman ini. |
| `/products` | Produk | Mengelola produk, harga jual, metode costing, mode stok, kebijakan stok, bahan produk, serta status aktif. |
| `/product-modifiers` | Variasi & Add-on | Mencari dan mengelola grup variasi, status aktif, aturan jumlah pilihan, opsi, serta produk yang menggunakan grup. |
| `/product-modifiers/:modifierGroupId` | Detail grup variasi | Mengelola opsi dalam grup (termasuk urutan dan status) serta assignment produk. |
| `/inventory-items` | Inventaris > Barang | Mengelola master barang inventaris dan melihat ringkasan stok/biaya. |
| `/inventory-items/:inventoryItemId` | Detail inventory item | Melihat detail item dan lot stok; edit data lot seperti sisa stok dan tanggal terkait. |
| `/inventory-productions` | Inventaris > Produksi | Membuat dan mengelola draft produksi, bahan yang digunakan, barang hasil, jumlah, tanggal, kedaluwarsa, dan notes; mendukung penyelesaian produksi. |
| `/inventory-transactions` | Inventaris > Riwayat | Melihat riwayat transaksi inventaris dengan filter, pencarian, dan pagination. |
| `/users` | Pengguna | Mengelola keanggotaan user di organisasi, termasuk role/status organisasi dan tindakan seperti approve, suspend, atau activate. |
| `/all-users` | Semua Pengguna | Halaman administrasi lintas organisasi untuk melihat user, role global, dan status akun. |
| `/umkm` | UMKM | Mengelola profil organisasi/UMKM, termasuk nama, username, email, telepon, alamat, logo, dan media sosial. |

Route `/` mengarahkan ke `/dashboard`. Route tak dikenal di area protected saat ini mengarahkan ke `/users`.

## Akses navigasi berdasarkan role

Sidebar memiliki aturan tampil berbasis role aplikasi dan/atau role organisasi. Konfigurasi sumbernya adalah `src/components/sidebar/components/sidebar-content/SidebarContent.constants.tsx`.

| Menu | Role aplikasi | Role organisasi |
|---|---|---|
| Dashboard | `ADMIN`, `SUPER_ADMIN` | `ADMIN`, `OWNER` |
| Penjualan | tidak dibatasi di konfigurasi menu | `ADMIN`, `OWNER`, `MEMBER` |
| Belanja | tidak dibatasi di konfigurasi menu | `ADMIN`, `OWNER`, `MEMBER` |
| Arus Kas | `ADMIN`, `SUPER_ADMIN` | `OWNER` |
| Produk, Variasi & Add-on, Inventaris, Pengguna | tidak dibatasi di konfigurasi menu | `ADMIN`, `OWNER`, `MEMBER` |
| Semua Pengguna, UMKM | `ADMIN`, `SUPER_ADMIN` | tidak dipakai di konfigurasi menu |

Tabel ini mendeskripsikan visibilitas menu di frontend, bukan jaminan otorisasi API. Route guard saat ini hanya memastikan token dan organisasi; backend harus menerapkan pemeriksaan akses untuk data dan operasi.

## Pola interaksi halaman

- Daftar data menggunakan tabel bersama, pagination, filter, sorting, atau pencarian sesuai domain.
- Form create dan edit umumnya dibuka dalam `FormDrawer`.
- Operasi destruktif dan beberapa perubahan status memakai modal konfirmasi bersama.
- Pesan proses/hasil disampaikan melalui Sonner toast; error API diproses lewat helper `apiErrorHandler`.
- Beberapa halaman laporan menerima rentang tanggal yang memengaruhi data yang diminta.
- Error pemuatan data dapat menampilkan kontrol retry pada komponen halaman.

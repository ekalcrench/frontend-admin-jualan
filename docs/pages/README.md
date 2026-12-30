# Dokumentasi Halaman

Folder ini menjelaskan inti dari setiap halaman yang terdaftar di `src/layouts/RouteLayout.tsx`. Setiap dokumen memuat tujuan, isi utama, tindakan, dan aturan yang tampak dari frontend. Rincian service dan endpoint tersedia di [dokumentasi layanan dan API](../layanan-dan-api.md); ringkasan route dan navigasi ada di [halaman dan navigasi](../halaman.md).

## Autentikasi dan organisasi

| Route | Dokumentasi |
|---|---|
| `/login` | [Login](login.md) |
| `/register` | [Register](register.md) |
| `/register/verify` | [Verifikasi registrasi](verifikasi-registrasi.md) |
| `/select-organizations` | [Pilih organisasi](pilih-organisasi.md) |

## Operasional usaha

| Route | Dokumentasi |
|---|---|
| `/dashboard` | [Dashboard](dashboard.md) |
| `/sales` | [Penjualan](penjualan.md) |
| `/purchases` | [Belanja](belanja.md) |
| `/cash-flows` | [Arus kas](arus-kas.md) |
| `/products` | [Produk](produk.md) |
| `/product-modifiers` | [Variasi & Add-on](variasi-add-on.md) |
| `/product-modifiers/:modifierGroupId` | [Detail variasi](detail-variasi.md) |
| `/inventory-items` | [Barang inventaris](barang-inventaris.md) |
| `/inventory-items/:inventoryItemId` | [Detail inventory item](detail-inventory-item.md) |
| `/inventory-productions` | [Produksi inventaris](produksi-inventaris.md) |
| `/inventory-transactions` | [Riwayat inventaris](riwayat-inventaris.md) |

## Pengelolaan pengguna dan organisasi

| Route | Dokumentasi |
|---|---|
| `/users` | [Pengguna organisasi](pengguna-organisasi.md) |
| `/all-users` | [Semua pengguna](semua-pengguna.md) |
| `/umkm` | [UMKM](umkm.md) |

## Catatan akses

- Route operasional memerlukan access token dan organisasi aktif.
- Route login, register, dan verifikasi adalah guest route.
- Sidebar menyaring sebagian menu menurut role aplikasi dan role organisasi. Pemeriksaan akses data tetap perlu diterapkan backend.
- Tindakan yang berhasil memperbarui cache data terkait; aturan dan penyimpanan final berada di backend.

# Variasi & Add-on

**Route:** `/product-modifiers` — **Tujuan:** Menyiapkan grup variasi yang dapat dipilih pelanggan untuk produk.

## Isi dan tindakan

- Mencari dan menelusuri grup modifier.
- Membuat, edit, activate/deactivate, dan delete grup.
- Melihat jumlah opsi dan jumlah produk yang menggunakan grup.
- Membuka detail grup melalui route `/product-modifiers/:modifierGroupId`.

## Aturan pilihan

Grup dapat dikonfigurasi sebagai wajib/tidak wajib, pilihan tunggal atau multiple, serta batas minimum dan maksimum pilihan. Opsi berisi nama, harga, status aktif, urutan, dan konfigurasi pemakaian inventaris bila digunakan.

Produk yang menggunakan suatu grup diatur melalui assignment pada halaman detail. Grup/opsi aktif kemudian tersedia pada form penjualan.

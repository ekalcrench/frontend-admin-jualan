# Barang Inventaris

**Route:** `/inventory-items` — **Tujuan:** Mengelola master jenis barang yang digunakan untuk stok dan operasional.

## Isi dan tindakan

- Ringkasan nilai aset inventaris.
- Tabel inventory item dengan pencarian dan pagination.
- `create`, edit, dan delete master barang.
- Navigasi ke detail item untuk melihat lot stok.

## Data barang

Form mencatat nama dan satuan. Satuan yang dikenali frontend: `GRAM`, `ML`, dan `PCS`. Daftar item juga menampilkan informasi stok/biaya yang diberikan backend. Item digunakan sebagai bahan produk, item pembelian, bahan produksi, atau barang hasil produksi.

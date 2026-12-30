# Riwayat Inventaris

**Route:** `/inventory-transactions` — **Tujuan:** Menelusuri aktivitas perubahan inventaris.

## Isi

- Tabel transaksi inventaris dengan pagination.
- Filter jenis transaksi dan barang.
- Pencarian serta rentang tanggal sesuai parameter daftar.
- Label transaksi diterjemahkan ke label tampilan melalui konstanta frontend.

Halaman ini bersifat pembacaan riwayat; tidak ada form create/edit/delete transaksi inventaris langsung di halaman. Perubahan berasal dari proses domain lain seperti pembelian, produksi, atau penjualan dan dicatat backend.

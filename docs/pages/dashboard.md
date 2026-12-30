# Dashboard

**Route:** `/dashboard` — **Tujuan:** Memberikan ringkasan performa bisnis dan kondisi operasional organisasi aktif.

## Bagian utama

### Performa bisnis

- Pemilih rentang tanggal laporan.
- KPI penjualan dan perbandingan dengan periode sebelumnya.
- Grafik tren penjualan.
- Produk teratas.

### Kondisi operasional

- Ringkasan balance kas.
- Ringkasan nilai aset inventaris.
- Peringatan stok produk terendah.

### Aktivitas terbaru

- Daftar order terbaru, termasuk nomor order, pelanggan, nilai, status, dan waktu.

Data dashboard dikumpulkan dari beberapa query, bukan satu request agregasi frontend. Tiap bagian memiliki loading/error state dan kontrol retry tersendiri. Nilai laporan mengikuti rentang tanggal yang dipilih.

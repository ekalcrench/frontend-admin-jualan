# Penjualan

**Route:** `/sales` — **Tujuan:** Mencatat dan mengelola order penjualan organisasi.

## Isi dan tindakan

- Tabel order dengan pencarian, filter status/jenis, rentang tanggal, dan pagination.
- `create` order, `edit` detail order, dan `delete` order.
- Order `UNPAID` dapat ditandai `PAID`.
- Order yang dipilih dapat dicetak jika Cleanter lokal tersedia.

## Form penjualan

Setiap order berisi nomor penjualan, jenis pesanan, dan satu atau lebih produk dengan jumlah. Produk dapat memiliki modifier/add-on. Total tampilan menghitung harga produk ditambah harga modifier dikalikan kuantitas.

Field tambahan mengikuti jenis order:

- `DELIVERY`: penerima, nomor telepon, alamat, ongkos kirim, latitude, longitude.
- `TAKEAWAY`: nama pelanggan, nomor telepon opsional, waktu pengambilan.
- `DINE_IN`: ID meja (ditandai sebagai fitur nanti), nama pelanggan opsional, jumlah tamu.

Jika produk mempunyai modifier wajib, form meminta pilihan sebelum produk dikonfirmasi. Validasi stok dan penyimpanan final dilakukan backend.

## Cetak

Struk menggunakan detail organisasi dan order (termasuk jenis order, item, modifier, total, dan informasi tertentu sesuai tipe order), lalu dikirim ke Cleanter di `localhost:9100`. Kegagalan koneksi ditampilkan sebagai error cetak dan tidak membatalkan order yang sudah tersimpan.

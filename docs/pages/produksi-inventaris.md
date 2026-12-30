# Produksi Inventaris

**Route:** `/inventory-productions` — **Tujuan:** Mencatat proses pembuatan barang hasil dengan menggunakan bahan inventaris.

## Isi dan tindakan

- Daftar preparation dengan filter tanggal/status, pencarian, dan pagination.
- Membuat dan edit draft produksi.
- Menghapus draft.
- Menjalankan action `complete` untuk menyelesaikan produksi.

## Data produksi

Form mencatat nama, barang hasil, jumlah hasil, tanggal produksi, kedaluwarsa (atau tanpa kedaluwarsa), notes/cara produksi, serta satu atau lebih bahan dan jumlah yang digunakan. Form menampilkan satuan dan stok bahan; input yang melebihi stok yang tersedia ditandai.

Status yang tampil adalah `DRAFT` atau `COMPLETED`. Penyelesaian dan perubahan stok final dilakukan backend; setelah mutation sukses, halaman menyegarkan query persediaan, lot, transaksi inventaris, produk, dan order.

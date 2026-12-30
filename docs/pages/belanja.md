# Belanja

**Route:** `/purchases` — **Tujuan:** Mencatat pembelian bahan/barang inventaris dari supplier.

## Isi dan tindakan

- Daftar purchase dengan filter, pencarian, rentang tanggal, status, dan pagination.
- Membuat, edit, dan menghapus purchase.
- Purchase `DRAFT` dapat dijalankan action `finalize`.

## Data purchase

Header mencatat nama supplier, nomor invoice, dan tanggal pembelian. Satu atau lebih baris barang mencatat:

- inventory item;
- jumlah dan ukuran kemasan;
- total harga;
- tanggal diterima (bisa sama dengan tanggal pembelian);
- tanggal kedaluwarsa atau pilihan tanpa tanggal kedaluwarsa.

Status yang ditangani frontend adalah `DRAFT` dan `FINALIZED`. Setelah finalize berhasil, query purchase, inventaris, lot, riwayat inventaris, produk, dan ringkasan cash flow terkait diperbarui. Perubahan saldo dan stok final diproses backend.

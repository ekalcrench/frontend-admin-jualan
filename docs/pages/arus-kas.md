# Arus Kas

**Route:** `/cash-flows` — **Tujuan:** Memantau transaksi, balance, serta cash in dan cash out organisasi.

## Isi dan tindakan

- Ringkasan balance kas dan ringkasan arus kas untuk rentang tanggal.
- Daftar transaksi dengan filter tanggal dan jenis transaksi.
- Membuat, edit, dan delete transaksi sesuai dukungan form.

## Jenis transaksi

Frontend mengenal tipe `PURCHASE`, `SALE`, `INVESTMENT`, dan `PROFIT_SHARING`. Form menyediakan input jenis transaksi, jumlah, tanggal transaksi, dan deskripsi. Beberapa jenis merupakan transaksi yang dibuat sebagai dampak proses domain lain dan bukan tipe yang dapat diedit bebas.

Angka balance dan cash flow berasal dari API. Halaman ini tidak menghitung ulang dampak transaksi bisnis di browser.

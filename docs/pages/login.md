# Login

**Route:** `/login` — **Tujuan:** Mengautentikasi user dan mengarahkan user ke organisasi yang dapat dikelola.

## Isi dan tindakan

- Form menerima email dan password.
- Password dapat ditampilkan/disembunyikan.
- Submit menjalankan validasi form, lalu mengirim kredensial ke auth service.
- Setelah login sukses, halaman mengambil daftar organisasi yang terkait dengan user.

## Alur setelah login

- **Satu organisasi:** aplikasi langsung meminta access token untuk organisasi tersebut dan membuka `/dashboard`.
- **Beberapa organisasi:** aplikasi membuka `/select-organizations`.
- **Tidak ada organisasi:** aplikasi menampilkan pesan bahwa user belum terdaftar di organisasi dan menghapus state login lokal.
- **Request gagal:** pesan error disampaikan melalui notifikasi; state login lokal dibersihkan.

Sesi disimpan di auth store browser. Token organisasi selanjutnya digunakan sebagai Bearer token pada request API.

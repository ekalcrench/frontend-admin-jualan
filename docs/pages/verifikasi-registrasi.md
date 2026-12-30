# Verifikasi Registrasi

**Route:** `/register/verify` — **Tujuan:** Memverifikasi pendaftaran dengan kode OTP dan menyediakan pengiriman ulang kode.

## Isi dan tindakan

- Form menggunakan email dan kode OTP.
- User mengirim kode untuk melanjutkan verifikasi.
- Tersedia kontrol untuk meminta OTP kembali, dengan timer yang mengatur kapan pengiriman ulang tersedia.
- Halaman dapat memeriksa status verifikasi melalui service autentikasi.

## Hasil

Request yang berhasil menampilkan notifikasi hasil dan melanjutkan alur autentikasi yang disediakan aplikasi. Masa berlaku kode, batas percobaan, dan kebijakan OTP ditentukan backend.

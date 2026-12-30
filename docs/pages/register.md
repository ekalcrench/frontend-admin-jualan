# Register

**Route:** `/register` — **Tujuan:** Membuat permintaan pendaftaran akun baru.

## Data dan tindakan

Form pendaftaran memuat:

- nama;
- email;
- password;
- konfirmasi password.

Submit divalidasi sebelum request registrasi dikirim. Jika request berhasil, user mengikuti alur verifikasi email melalui route `/register/verify`. Pesan sukses maupun error ditampilkan oleh halaman.

## Catatan

- Halaman ini hanya untuk guest; sesi yang sudah aktif diarahkan keluar dari guest route.
- Kebijakan password, keunikan email, dan pembuatan akun final ditentukan backend.

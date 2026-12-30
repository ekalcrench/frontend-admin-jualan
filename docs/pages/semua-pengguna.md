# Semua Pengguna

**Route:** `/all-users` — **Tujuan:** Mengelola akun user pada lingkup administrasi sistem, bukan hanya anggota organisasi aktif.

## Isi dan tindakan

- Daftar user dengan pencarian/filter, pagination, role global, dan status akun.
- Mengubah role user.
- Suspend atau activate akun.

Role global frontend: `ADMIN`, `SUPER_ADMIN`, dan `USER`. Status akun: `PENDING_EMAIL`, `ACTIVE`, dan `SUSPENDED`. Tindakan di sini berbeda dari halaman [Pengguna Organisasi](pengguna-organisasi.md), yang mengelola role dan status keanggotaan pada organisasi tertentu.

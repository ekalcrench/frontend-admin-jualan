# Pengguna Organisasi

**Route:** `/users` — **Tujuan:** Mengelola keanggotaan user di organisasi yang sedang aktif.

## Isi dan tindakan

- Daftar anggota organisasi dengan pencarian/filter status dan pagination.
- Menambahkan user ke organisasi.
- Mengubah role keanggotaan.
- Approve anggota yang menunggu persetujuan.
- Suspend atau activate keanggotaan.

## Role dan status

Role organisasi yang dikenal: `OWNER`, `ADMIN`, dan `MEMBER`. Status mencakup `APPROVED`, `PENDING_APPROVAL`, `REJECTED`, dan `SUSPENDED`. Label peran pada UI dapat berbeda dari enum kode, misalnya `MEMBER` ditampilkan sebagai User.

Role/status ini adalah keanggotaan organisasi, bukan role global akun yang dikelola di [Semua Pengguna](semua-pengguna.md). Akses API harus diverifikasi backend.

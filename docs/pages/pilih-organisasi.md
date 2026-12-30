# Pilih Organisasi

**Route:** `/select-organizations` — **Tujuan:** Memilih konteks organisasi saat user memiliki lebih dari satu organisasi.

## Isi dan tindakan

- Halaman memuat organisasi yang terkait dengan user yang login.
- User memilih satu organisasi melalui form.
- Submit meminta backend membuat access token untuk organisasi terpilih.
- Jika berhasil, organisasi aktif dan token disimpan di auth store, lalu aplikasi membuka `/dashboard`.
- Tombol kembali menjalankan logout, membersihkan sesi lokal, lalu menavigasi kembali.

Halaman ini adalah protected route, namun organisasi belum diwajibkan sampai user memilihnya. Halaman operasional berikutnya mensyaratkan organisasi aktif.

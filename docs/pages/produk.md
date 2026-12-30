# Produk

**Route:** `/products` — **Tujuan:** Mengelola katalog produk yang ditawarkan oleh organisasi.

## Isi dan tindakan

- Daftar produk dengan pencarian, pagination, dan status aktif.
- `create`, `edit`, `delete`, serta activate/deactivate produk.
- Menampilkan informasi harga jual, stok, strategi costing, dan bahan.

## Data produk

Form dapat mencatat nama dan harga jual, costing method `AUTOMATIC` atau `MANUAL`, stock management `UNTRACKED`, `MANUAL`, atau `INVENTORY`, serta inventory policy `STRICT` atau `ALLOW_NEGATIVE`. Mode tertentu menyediakan input stok atau biaya manual. Produk berbasis inventaris dapat memuat komposisi bahan berupa inventory item dan jumlahnya.

Grup modifier yang ditawarkan bersama produk diatur melalui halaman [Variasi & Add-on](variasi-add-on.md). Arti final pengaturan stok/costing dan perhitungannya ditentukan backend.

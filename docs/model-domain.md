# Model Domain

Dokumen ini memberi gambaran konseptual dari tipe frontend di `src/types/`. Ini bukan skema database dan tidak mendeskripsikan primary key, foreign key, atau mapping ORM.

## Konteks dan hubungan

```mermaid
erDiagram
    USER ||--o{ ORGANIZATION_USER : memiliki_keanggotaan
    ORGANIZATION ||--o{ ORGANIZATION_USER : memiliki_anggota
    ORGANIZATION ||--o{ PRODUCT : memiliki
    ORGANIZATION ||--o{ INVENTORY_ITEM : memiliki
    ORGANIZATION ||--o{ ORDER : menerima
    ORGANIZATION ||--o{ PURCHASE : mencatat
    ORGANIZATION ||--o{ PREPARATION : mencatat
    ORGANIZATION ||--o{ CASH_TRANSACTION : mencatat
    PRODUCT ||--o{ PRODUCT_INGREDIENT : menggunakan
    INVENTORY_ITEM ||--o{ PRODUCT_INGREDIENT : menjadi_bahan
    PRODUCT ||--o{ PRODUCT_MODIFIER_ASSIGNMENT : memakai
    MODIFIER_GROUP ||--o{ PRODUCT_MODIFIER_ASSIGNMENT : dipasang
    MODIFIER_GROUP ||--o{ MODIFIER_OPTION : memiliki
    ORDER ||--|{ ORDER_ITEM : berisi
    PRODUCT ||--o{ ORDER_ITEM : dijual_sebagai
    PURCHASE ||--|{ PURCHASE_ITEM : memiliki
    INVENTORY_ITEM ||--o{ PURCHASE_ITEM : dibeli_sebagai
    INVENTORY_ITEM ||--o{ INVENTORY_LOT : memiliki_lot
    PREPARATION ||--|{ PREPARATION_ITEM : memakai_bahan
    INVENTORY_ITEM ||--o{ PREPARATION_ITEM : dipakai_sebagai_bahan
    INVENTORY_ITEM ||--o{ PREPARATION : menjadi_barang_hasil
```

Relasi pada diagram adalah pembacaan konseptual dari tipe respons dan form frontend. Diagram tidak menjamin kardinalitas/constraint database server.

## Siklus status

| Resource | Nilai status di frontend | Aksi terkait |
|---|---|---|
| Akun user | `PENDING_EMAIL`, `ACTIVE`, `SUSPENDED` | Verifikasi, activate, suspend |
| Keanggotaan organisasi | `APPROVED`, `PENDING_APPROVAL`, `REJECTED`, `SUSPENDED` | Approve, activate, suspend |
| Purchase | `DRAFT`, `FINALIZED` | Create/edit draft, finalize |
| Preparation | `DRAFT`, `COMPLETED` | Create/edit draft, complete |
| Order | `UNPAID`, `PAID` | Create/edit order, mark paid |
| Product, modifier group/option | `isActive` boolean | Activate/deactivate melalui action service |
| Meja dine-in | `AVAILABLE`, `OCCUPIED` | Ditampilkan pada tipe respons meja; form menandai ID meja sebagai fitur mendatang |

## Aturan stok dan biaya produk

Tipe `Product` menampung:

- `stockManagement`: `UNTRACKED`, `MANUAL`, atau `INVENTORY`.
- `inventoryPolicy`: `STRICT` atau `ALLOW_NEGATIVE`.
- `costingMethod`: `AUTOMATIC` atau `MANUAL`.
- Daftar bahan yang mengaitkan produk dengan inventory item dan jumlah.

Perilaku kalkulasi costing, dampak mutasi stok, dan aturan penjualan dengan stok negatif bergantung pada backend. Frontend menampilkan pilihan dan data yang dikirim, bukan implementasi akuntansi server.

## Inventaris, lot, dan biaya

Inventory item memiliki satuan `GRAM`, `ML`, atau `PCS` dan ringkasan seperti total stock, total cost, serta average cost. Lot menyimpan konteks penerimaan, kuantitas yang tersisa, biaya, dan tanggal kedaluwarsa. Riwayat perubahan dipaparkan melalui inventory transaction service.

Purchase item dapat mencatat kuantitas, package size, total cost, tanggal diterima, dan tanggal kedaluwarsa. Preparation menghubungkan input bahan dan barang hasil serta memiliki output quantity/cost pada tipe respons.

## Penjualan dan harga

Order tersusun atas order items. Item memuat kuantitas, harga, biaya, modifier dan subtotal pada response type. Order memiliki salah satu rincian jenis pemenuhan:

- Delivery: penerima, kontak, alamat, ongkos kirim, koordinat.
- Takeaway: pelanggan, telepon opsional, waktu pengambilan.
- Dine-in: informasi meja, nama opsional, jumlah tamu.

Harga/total yang ditampilkan di form atau struk adalah perilaku frontend berdasarkan data respons dan input form; nilai final disimpan/dihitung backend.

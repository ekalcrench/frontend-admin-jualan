# Alur Bisnis Utama

Admin Jualan membantu pemilik dan staf usaha mengelola katalog, persediaan, pembelian, produksi, penjualan, arus kas, serta anggota organisasi dari satu panel. Pengguna bekerja dalam konteks organisasi aktif sehingga data operasional yang ditampilkan terkait dengan organisasi yang dipilih.

## Domain Entities

| Entitas | Konteks | Makna dan relasi bisnis |
|---|---|---|
| User | Akun dan akses | Identitas yang login; dapat memiliki keanggotaan pada satu atau lebih organisasi. Memiliki role/status akun global. |
| Organization / UMKM | Organisasi usaha | Wadah data usaha dan profil bisnis; mempunyai anggota, produk, persediaan, transaksi, dan metadata untuk struk. |
| OrganizationUser | Keanggotaan organisasi | Menghubungkan user dengan organisasi serta menyimpan role dan status akses organisasi. |
| Product | Katalog penjualan | Barang/jasa yang dijual; dapat memiliki harga, strategi stok dan costing, bahan inventaris, serta grup modifier. |
| Product ingredient | Resep produk | Menghubungkan produk dengan barang inventaris yang digunakan sebagai bahan. |
| Modifier group dan option | Kustomisasi penjualan | Grup pilihan yang dapat dipasang ke produk; aturan grup mengendalikan pilihan, sementara opsi dapat memengaruhi harga dan/atau penggunaan inventaris. |
| Inventory item | Persediaan | Master barang dengan satuan; digunakan sebagai bahan, barang hasil produksi, atau stok yang dikelola. |
| Inventory lot | Lot persediaan | Kelompok stok yang berkaitan dengan barang inventaris dan menyimpan kuantitas tersisa, biaya, tanggal penerimaan, serta kedaluwarsa. |
| Purchase dan purchase item | Pengadaan | Catatan pembelian supplier beserta item, kuantitas/ukuran, biaya, dan informasi lot; mempunyai status `DRAFT` atau `FINALIZED`. |
| Preparation dan preparation item | Produksi | Catatan produksi yang mengonsumsi bahan inventaris dan menghasilkan barang inventaris; mempunyai status `DRAFT` atau `COMPLETED`. |
| Order dan order item | Penjualan | Transaksi penjualan dengan satu jenis pemenuhan (`DELIVERY`, `TAKEAWAY`, `DINE_IN`), item produk, modifier, jumlah, dan status `PAID` atau `UNPAID`. |
| Cash transaction | Arus kas | Catatan pemasukan/pengeluaran bertipe `PURCHASE`, `SALE`, `INVESTMENT`, atau `PROFIT_SHARING`, dapat merujuk transaksi sumber. |
| Inventory transaction | Audit persediaan | Riwayat perubahan inventaris yang dapat ditampilkan untuk penelusuran aktivitas stok. |

## Service-to-Domain Mapping

Frontend tidak terdiri dari microservice backend. Tabel ini memetakan modul service frontend ke konteks domain API yang diakses.

| Service frontend | Konteks | Data utama | Ketergantungan/pertukaran data |
|---|---|---|---|
| `auth`, `users` | Identitas dan autentikasi | User, token, organisasi user | Auth menyediakan token; user service memberi daftar organisasi dan data akun. |
| `organizations`, `organization-users` | Administrasi organisasi | Profil organization dan keanggotaan | Keanggotaan menentukan organisasi/role yang tersedia bagi user. |
| `products`, `product-modifiers` | Katalog | Product, bahan produk, grup dan opsi modifier, assignment | Produk mengacu pada inventory item; modifier dikaitkan ke produk dan opsi tertentu dapat mengacu pada persediaan. |
| `inventory-items`, `inventory-lots`, `inventory-transactions` | Persediaan | Master item, lot, riwayat transaksi | Pembelian, produksi, dan order berhubungan dengan data/riwayat inventaris. |
| `purchases` | Pengadaan | Purchase dan purchase item | Item pembelian memilih inventory item; finalisasi menyegarkan UI persediaan, lot, produk, dan cash flow. |
| `preparations` | Produksi | Preparation, input bahan, output produksi | Menggunakan inventory item untuk bahan serta barang hasil; penyelesaian menyegarkan tampilan stok dan riwayat. |
| `orders` | Penjualan dan pelaporan | Order, order item, ringkasan, tren | Memilih product dan modifier; query penjualan memasok dashboard. `markPaid` juga menyegarkan cache cash flow. |
| `cash-transactions` | Keuangan | Transaksi, balance, arus kas | Ringkasan dipakai dashboard; order/purchase terkait dengan refresh cache keuangan. |
| `printer` | Perangkat lokal | Blok struk | Memakai order dan organization dari frontend, lalu meneruskannya ke Cleanter lokal. |

Backend adalah sumber kebenaran data. Hubungan di atas menggambarkan kontrak dan invalidasi cache yang terlihat dari frontend, bukan detail deployment atau batas database backend.

## Primary Workflows

### Workflow 1: Login dan masuk ke organisasi

1. User mengirim email dan password melalui halaman Login; form diperiksa dengan schema Zod.
2. Frontend mengirim request login ke backend dan menyimpan user serta access token.
3. Frontend mengambil organisasi yang dapat diakses user.
4. Jika tidak ada organisasi, user diberi pesan bahwa ia belum terdaftar pada organisasi dan state login dibersihkan.
5. Jika hanya ada satu organisasi, frontend langsung meminta token untuk organisasi itu.
6. Jika ada beberapa organisasi, user memilih salah satu di `/select-organizations`; frontend meminta token konteks organisasi.
7. Setelah token organisasi disimpan, user diarahkan ke dashboard. Request selanjutnya menyertakan Bearer token.

### Workflow 2: Membuat penjualan

1. Kasir membuka form Penjualan dan memilih jenis order.
2. Form menampilkan informasi khusus jenis order: penerima dan alamat untuk `DELIVERY`, pelanggan/waktu ambil untuk `TAKEAWAY`, atau informasi meja/tamu untuk `DINE_IN`.
3. Kasir menambahkan satu atau lebih produk dan jumlah. Frontend mengambil options produk, harga, serta informasi stok yang dikembalikan API.
4. Jika produk memiliki grup modifier wajib, frontend memuat assignment grup dan meminta pilihan sebelum produk dapat dipakai. Kasir juga dapat membuka dialog untuk mengubah modifier.
5. Frontend menghitung total tampilan dari harga dasar ditambah harga modifier, dikalikan jumlah. Validasi input form dilakukan di frontend dan backend tetap menjadi otoritas final.
6. Saat disimpan, frontend mengirim `create` atau `edit` order. Pada edit, payload dapat berisi item baru, item berubah, serta ID item yang dihapus.
7. Setelah berhasil, daftar order, produk, inventaris, lot, dan riwayat inventaris di-refresh melalui invalidasi query.
8. Order dapat ditandai `PAID` melalui aksi tersendiri. Selesai `markPaid`, frontend juga refresh ringkasan penjualan dan data arus kas.
9. Untuk mencetak, data order dan profil organisasi dirangkai menjadi struk, kemudian dikirim ke Cleanter di komputer lokal.

Jenis `DELIVERY` di frontend menambahkan ongkos kirim ke total struk. Form `DINE_IN` menampilkan ID meja dengan label “Fitur Nanti”; dokumentasi ini tidak menganggap integrasi meja telah tersedia.

### Workflow 3: Pengadaan dan finalisasi pembelian

1. Pengguna mencatat supplier, nomor invoice, tanggal pembelian, dan satu atau lebih item inventaris.
2. Setiap item menyertakan kuantitas, ukuran kemasan, total biaya, tanggal penerimaan (dapat sama dengan tanggal pembelian), serta tanggal kedaluwarsa atau pilihan tanpa kedaluwarsa.
3. Pembelian dibuat/diedit dalam status draft menurut tipe status frontend.
4. Aksi `finalize` mengirim request khusus untuk finalisasi pembelian.
5. Setelah finalisasi berhasil, frontend menyegarkan daftar purchase, data item dan options stok, lot, transaksi inventaris, produk, serta daftar dan balance arus kas.

Efek rinci finalisasi (misalnya aturan biaya dan pembentukan lot) dijalankan oleh backend dan tidak ditetapkan ulang oleh dokumentasi frontend ini.

### Workflow 4: Menyelesaikan produksi inventaris

1. Pengguna membuat preparation dengan nama, barang hasil, jumlah hasil, tanggal produksi, informasi kedaluwarsa, notes, dan daftar bahan.
2. Form menampilkan satuan bahan/hasil dan stok bahan yang tersedia dari options API; UI menandai input jika jumlah bahan yang dipilih melebihi stok yang dilaporkan.
3. Preparation dapat disimpan sebagai `DRAFT`, lalu diedit atau dihapus.
4. Aksi `complete` menyelesaikan produksi melalui backend.
5. Setelah berhasil, frontend menyegarkan daftar preparation, inventory items/options, lots, riwayat transaksi, produk, dan order.

### Workflow 5: Mengelola produk dan variasi

1. Pengguna membuat produk dengan harga jual, metode costing, mode pengelolaan stok, kebijakan stok, dan komposisi bahan (bila digunakan).
2. Pengguna dapat membuat grup modifier, mendefinisikan opsi dan batas pilihan, serta mengaktifkan/nonaktifkan opsi.
3. Grup modifier di-assign ke produk; urutan grup dan opsi dapat diatur.
4. Saat penjualan memilih produk, assignment modifier aktif diambil untuk menampilkan pilihan.
5. Mutation produk/modifier memperbarui query cache yang relevan, termasuk product options dan assignment.

## Cross-Service Data Flows

- **Login dan organisasi**: Auth menghasilkan token user → users service mengembalikan organisasi yang terkait → auth meminta token konteks organisasi → service domain memakai token itu pada request berikutnya.
- **Order dan katalog**: Order form mengambil product options (nama, harga, status stok) → meminta grup modifier produk saat perlu → menyertakan ID produk, jumlah, dan ID opsi modifier ke API order. Nama dan harga opsi yang ditampilkan berasal dari data yang dikembalikan service.
- **Pembelian dan persediaan**: Purchase item memilih inventory item; setelah `finalize`, frontend refreshes purchase, inventory, lot, transaksi inventaris, produk, serta data cash transaction/balance.
- **Produksi dan persediaan**: Preparation menggunakan inventory items sebagai input dan output; setelah `complete`, frontend memperbarui query inventory, lot, transaksi inventaris, produk, dan order.
- **Order dan dashboard**: Dashboard memuat overview, tren penjualan, produk teratas, dan order terbaru melalui query order terpisah; komponen keuangan dan stok mengambil data cash transaction, inventory assets, dan lowest stocks.
- **Order dan printer**: Frontend menyusun konten struk dari order serta organisasi, kemudian memanggil Cleanter lokal. Jika bridge tidak tersedia, request gagal dan service mengembalikan error printer.

Tidak ada agregator gateway multi-service yang terlihat di frontend. Komposisi ringkasan dashboard dilakukan melalui beberapa query terpisah dari browser.

## Business Workflow Sequence

<!-- mermaid-checked: every participant uses `participant Id as "Label"`, no \n in aliases/messages/notes, every alt/opt/loop closed by end, no `:` inside any alias -->
```mermaid
sequenceDiagram
    participant Cashier as "Kasir"
    participant UI as "Frontend Admin Jualan"
    participant Auth as "Auth API"
    participant ProductAPI as "Product API"
    participant ModifierAPI as "Modifier API"
    participant OrderAPI as "Order API"
    participant Printer as "Cleanter Lokal"

    Cashier->>UI: Login dengan email dan password
    UI->>Auth: Validasi kredensial
    Auth-->>UI: User dan access token
    UI->>Auth: Minta token untuk organisasi terpilih
    Auth-->>UI: Token konteks organisasi
    Cashier->>UI: Buka form penjualan dan pilih produk
    UI->>ProductAPI: Ambil product options dan stok
    ProductAPI-->>UI: Produk, harga, dan informasi stok
    UI->>ModifierAPI: Ambil grup modifier produk
    ModifierAPI-->>UI: Grup dan opsi modifier aktif
    alt Form valid dan pilihan modifier memenuhi aturan UI
        Cashier->>UI: Isi detail order dan simpan
        UI->>OrderAPI: Kirim create order
        alt Backend menerima order
            OrderAPI-->>UI: Order tersimpan
            UI-->>Cashier: Tampilkan notifikasi berhasil
            Cashier->>UI: Minta cetak struk
            UI->>Printer: Kirim konten struk
            alt Cleanter siap
                Printer-->>UI: Hasil print
                UI-->>Cashier: Tampilkan hasil cetak
            else Cleanter tidak tersedia
                Printer-->>UI: Error koneksi printer
                UI-->>Cashier: Tampilkan pesan gagal cetak
            end
        else Backend menolak order
            OrderAPI-->>UI: Error API
            UI-->>Cashier: Tampilkan pesan error
        end
    else Input form belum valid
        UI-->>Cashier: Tampilkan validasi dan minta perbaikan
    end
```

Diagram memperlihatkan kontrak interaksi UI yang tampak di frontend. Validasi ketersediaan stok dan aturan bisnis final tetap menjadi tanggung jawab backend.

## Business Rules & Decision Logic

### Validasi dan keputusan yang terlihat

- Login memakai validasi schema form sebelum request dikirim.
- Registrasi dan verifikasi memakai alur OTP; detail masa berlaku dan kebijakan OTP ditentukan backend.
- Organisasi harus dipilih sebelum halaman admin dapat dibuka. Jumlah organisasi menentukan auto-select atau halaman pemilihan.
- Form order menyesuaikan field dengan jenis `DELIVERY`, `TAKEAWAY`, atau `DINE_IN`.
- Order item memerlukan produk dan jumlah yang memenuhi schema form; pilihan modifier dipengaruhi grup modifier dan aturan pilihan pada data API.
- Produk dapat menggunakan mode stok `UNTRACKED`, `MANUAL`, atau `INVENTORY`, kebijakan `STRICT` atau `ALLOW_NEGATIVE`, serta costing `AUTOMATIC` atau `MANUAL`.
- Preparation menampilkan stok bahan dan indikasi kekurangan berdasarkan data options. Keputusan akhir tetap di backend.
- Purchase memiliki status `DRAFT` dan `FINALIZED`; preparation memiliki `DRAFT` dan `COMPLETED`; order memiliki `UNPAID` dan `PAID`.
- Jenis transaksi arus kas yang dikenal frontend: `PURCHASE`, `SALE`, `INVESTMENT`, dan `PROFIT_SHARING`. Form tertentu membatasi tipe yang dapat diedit langsung.
- Dashboard dan daftar transaksi dapat dibatasi berdasarkan tanggal, status, pencarian, dan pagination sesuai halaman.

### Dampak dan error

- Unauthorized mengakhiri sesi lokal dan mengarahkan user ke halaman login.
- API error ditampilkan melalui helper error UI; kesalahan tidak diartikan sebagai operasi sukses.
- Operasi penghapusan memerlukan konfirmasi pada halaman yang menyediakan modal tersebut.
- Finalisasi purchase, penyelesaian preparation, serta perubahan pembayaran order memakai endpoint action tersendiri dan memicu refresh cache domain terkait.
- Frontend tidak menunjukkan transaksi database, mekanisme rollback, event bus, audit backend, atau kompensasi lintas domain; detail tersebut tidak diasumsikan di sini.

> Catatan: aturan bisnis yang hanya berada di backend, termasuk validasi transaksi dan perhitungan final, tidak dapat ditelusuri dari repository frontend.

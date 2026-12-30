# Layanan dan API

## Pola komunikasi

`src/config/api.ts` membuat satu Axios `apiClient` dengan `baseURL` dari `VITE_API_BASE_URL`.

- Request interceptor menambahkan `Authorization: Bearer <accessToken>` jika token tersedia.
- Response interceptor menangani unauthorized: logout state lokal dan navigasi ke `/login`, kemudian tetap me-reject error agar pemanggil dapat menanganinya.
- Endpoint disentralisasi di `src/constants/api.ts`.
- Setiap domain memiliki file `.api.ts` untuk HTTP, `.query.ts` untuk query, `.mutation.ts` untuk mutation, dan `.constants.ts` untuk query keys; beberapa domain juga memiliki `.types.ts`.
- Operasi mutation yang berhasil umumnya me-refresh cache terkait sehingga daftar, ringkasan, dan options dapat memuat data terbaru.

## Kelompok service dan operasi

| Service | Tanggung jawab | Operasi penting yang tersedia |
|---|---|---|
| `auth` | Registrasi, verifikasi email, login, konteks organisasi, logout | `register`, `registerVerify`, pemeriksaan/resend OTP, `login`, `loginOrganization`, `logout` |
| `users` | Data akun user dan daftar opsi user | fetch daftar/detail/options, organisasi user, `editUser`, `suspendUser`, `activateUser` |
| `organizations` | Data organisasi/UMKM | fetch daftar/detail, create, edit, delete |
| `organization-users` | Hubungan user dengan organisasi | fetch daftar, create/edit keanggotaan, `approve`, `suspend`, `activate` |
| `products` | Produk, options produk, stok rendah | fetch daftar/detail/options, create, edit, delete, activate |
| `product-modifiers` | Grup variasi, opsi, assignment grup ke produk | create/edit/delete grup dan opsi, status aktif, reorder, fetch/replace/remove assignment |
| `inventory-items` | Master barang, options dan ringkasan aset | fetch daftar/detail/options, options-with-stock, assets, create, edit, delete |
| `inventory-lots` | Lot stok per barang | fetch daftar lot dan edit lot |
| `purchases` | Pembelian stok barang | fetch daftar/detail, create, edit, delete, `finalize` |
| `preparations` | Produksi barang hasil dari bahan inventaris | fetch daftar/detail, create, edit, delete, `complete` |
| `inventory-transactions` | Riwayat perubahan inventaris | fetch daftar transaksi |
| `orders` | Penjualan/order dan laporan penjualan | fetch daftar/detail/recent, overview, overview items, sales trend, top products, create/edit/delete, `markPaid` |
| `cash-transactions` | Transaksi dan ringkasan arus kas | fetch daftar/detail, balance, cash flow, create, edit, delete |
| `printer` | Koneksi dan pencetakan struk di perangkat lokal | pemeriksaan health dan pengiriman print request ke Cleanter |

## Endpoint backend

Semua path di tabel relatif terhadap `VITE_API_BASE_URL`. Method di bawah adalah method yang dipakai fungsi API frontend.

| Domain | Method dan path |
|---|---|
| Auth | `POST /auth/login`, `POST /auth/login/organization`, `POST /auth/logout`, `POST /auth/register`, `PUT /auth/register/verify`, `GET /auth/register/verify` (pemeriksaan status), `POST /auth/resend-otp` |
| Users | `GET /users`, `GET /users/:id`, `PATCH /users/:id`, `POST /users/:id/activate`, `POST /users/:id/suspend`, `GET /users/:id/organizations`, `GET /users/options` |
| Organizations | `GET /organizations`, `GET /organizations/:id`, `POST /organizations`, `PATCH /organizations/:id`, `DELETE /organizations/:id` |
| Organization users | `GET /organization-users`, `POST /organization-users`, `PATCH /organization-users/:id`, `POST /organization-users/:id/approve`, `POST /organization-users/:id/suspend`, `POST /organization-users/:id/activate` |
| Inventory items | `GET /inventory-items`, `GET /inventory-items/:id`, `POST /inventory-items`, `PATCH /inventory-items/:id`, `DELETE /inventory-items/:id`, `GET /inventory-items/options`, `GET /inventory-items/options/with-stock`, `GET /inventory-items/assets` |
| Inventory lots | `GET /inventory-lots`, `PATCH /inventory-lots/:id` |
| Purchases | `GET /purchases`, `GET /purchases/:id`, `POST /purchases`, `PATCH /purchases/:id`, `DELETE /purchases/:id`, `POST /purchases/:id/finalize` |
| Preparations | `GET /preparations`, `GET /preparations/:id`, `POST /preparations`, `PATCH /preparations/:id`, `DELETE /preparations/:id`, `POST /preparations/:id/complete` |
| Products | `GET /products`, `GET /products/:id`, `POST /products`, `PATCH /products/:id`, `DELETE /products/:id`, `GET /products/options`, `GET /products/lowest-stocks`, `POST /products/:id/activate` |
| Modifier groups/options | `GET /product-modifier-groups`, `GET /product-modifier-groups/:id`, `POST /product-modifier-groups`, `PATCH /product-modifier-groups/:id`, `PATCH /product-modifier-groups/:id/status`, `DELETE /product-modifier-groups/:id`, `GET|POST /product-modifier-groups/:id/options`, `PATCH|DELETE /product-modifier-options/:id`, `PATCH /product-modifier-options/:id/status`, `PATCH /product-modifier-groups/:id/options/reorder` |
| Modifier assignment | `GET|PUT /products/:productId/modifier-groups`, `DELETE /products/:productId/modifier-groups/:modifierGroupId`, `PATCH /products/:productId/modifier-groups/reorder` |
| Orders | `GET /orders`, `GET /orders/:id`, `POST /orders`, `PATCH /orders/:id`, `DELETE /orders/:id`, `POST /orders/:id/mark-paid`, `GET /orders/overview`, `GET /orders/overview-items`, `GET /orders/recent`, `GET /orders/sales-trend`, `GET /orders/top-products` |
| Inventory transactions | `GET /inventory-transactions` |
| Cash transactions | `GET /cash-transactions`, `GET /cash-transactions/:id`, `POST /cash-transactions`, `PATCH /cash-transactions/:id`, `DELETE /cash-transactions/:id`, `GET /cash-transactions/balance`, `GET /cash-transactions/cash-flow` |

Frontend membangun parameter filter/pagination sesuai service tiap domain. Detail validasi parameter, skema database, dan aturan respons server ditentukan backend.

## Hubungan mutation dan cache

- `create/edit/delete/finalize` pembelian menyegarkan data yang berkaitan dengan purchase, inventaris, lot, transaksi inventaris, produk, dan pada operasi finalisasi juga cache arus kas/balance.
- Penyelesaian produksi menyegarkan daftar produksi, inventaris, lot, transaksi inventaris, produk, dan order.
- Perubahan order menyegarkan order, produk, inventaris, lot, dan riwayat inventaris. `markPaid` juga memperbarui dashboard penjualan dan cache cash transaction.
- Perubahan produk atau modifier menyegarkan daftar/options atau assignment yang bergantung padanya.

Invalidasi cache menunjukkan dependensi UI terhadap resource lain; itu sendiri bukan dokumentasi kontrak pasti mengenai bagaimana backend menghitung atau menyimpan dampak akuntansinya.

## Penanganan error

- Error API pada form dan halaman umumnya diteruskan ke `apiErrorHandler`.
- Unauthorized ditangani interceptor global dan mengakhiri sesi lokal.
- Komponen tertentu menyediakan retry untuk query yang gagal.
- Error printer dipetakan menjadi `ThermalPrinterError`, termasuk kasus Cleanter tidak dapat dihubungi dan respons non-success.

## Printer

`printer.service.ts` menggunakan `fetch` terpisah dari `apiClient`:

- Health check: `GET http://localhost:9100/health`, timeout 3 detik.
- Print: `POST http://localhost:9100/print`, timeout 30 detik, payload berisi blok konten dan opsi seperti lebar kertas (default 58) serta pemotongan kertas.
- Format struk dibentuk di `src/utils/print.ts`, menggabungkan data order dan organisasi.

Browser perlu mengakses Cleanter lokal. Perilaku CORS dan instalasi Cleanter berada di luar repository frontend ini.

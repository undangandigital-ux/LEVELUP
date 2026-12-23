# LEVELUP - Website Top Up Game

Website top up game dengan desain dark neon.

## Teknologi
- HTML
- CSS
- JavaScript
- LocalStorage untuk keranjang
- Supabase untuk autentikasi dan data pesanan

## Menjalankan
1. Buka folder project-topup di VS Code.
2. Pastikan semua folder dan file sesuai struktur.
3. Install ekstensi Live Server.
4. Klik kanan index.html.
5. Pilih Open with Live Server.

## Catatan
Client Supabase dikonfigurasi di `js/supabase.js`; halaman yang memakai Supabase memuat SDK JavaScript v2 dari jsDelivr.
Login admin memerlukan tabel `profiles` dengan kolom `id` dan `role`. Akses admin ditentukan oleh `role = admin`.
Checkout dan dashboard memerlukan tabel `orders` dengan kolom yang dipakai oleh `js/checkout.js` dan `js/dashboard.js`.
Dashboard admin menyediakan tindakan untuk menandai pembayaran lunas dan menyelesaikan pesanan; penyelesaian hanya dapat dilakukan setelah pembayaran berstatus lunas.
Pencarian status pesanan memerlukan fungsi RPC `get_order_status` dengan argumen `p_order_code`.
Aktifkan Row Level Security (RLS) dan buat kebijakan yang sesuai untuk tabel `profiles` dan `orders`, termasuk izin UPDATE khusus admin untuk status pesanan. Publishable key boleh digunakan di browser, tetapi jangan pernah menaruh service_role key di frontend.
Harga paket masih contoh. Pembayaran QRIS masih simulasi dan belum terhubung ke payment gateway.
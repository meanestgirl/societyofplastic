# Secrets of Burnbook 💖

Kuis Plastics + Burn Book publik. HTML, CSS, dan JavaScript biasa, tanpa build.

## Struktur
- `index.html`: halaman utama
- `style-*.css`: tampilan (urutannya penting)
- `js/config.js`: **URL dan key Supabase diisi di sini**
- `js/app-*.js` dan lainnya: logika (urutan `<script>` di `index.html` penting)
- `assets/`: gambar, font, lagu
- `supabase/schema.sql`: setup database (hanya untuk project baru)

## Supabase
1. Buka `js/config.js`, isi `supabaseUrl` dan `anonKey` (anon / publishable).
   **Jangan pernah** memasukkan `service_role` atau secret key.
2. Kalau database belum ada, jalankan `supabase/schema.sql` di SQL Editor.
3. Admin: buka situs dengan akhiran `#admin`.

Kalau config kosong, situs jalan dalam mode lokal (halaman hanya tersimpan sementara di perangkat sendiri).

## Coba di komputer
    python3 -m http.server 8000
Lalu buka http://localhost:8000

## Online pakai GitHub Pages
Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.

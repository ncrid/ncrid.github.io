# Aturan desain Nacara

Semua bentuk berasal dari logo. Halaman baru memakai token di `src/styles/global.css`, tidak membuat warna atau ukuran sendiri.

**Warna.** Putih sebagai dasar. `--blue-deep` untuk bidang besar, `--blue` untuk tombol dan huruf logo, `--ink` untuk teks, `--night` untuk bidang produk, `--mist` untuk bidang tenang. `--cyan` hanya dipakai di atas `--night`, mengikuti versi gelap logo.

**Tema gelap.** Dipilih lewat tombol di header; bawaannya terang. Komponen memakai token, bukan warna langsung: `--ink` untuk teks, `--ground`, `--mist`, dan `--paper` untuk bidang yang ikut tema, `--night` untuk bidang yang selalu gelap, `--link` untuk tautan, `--block` untuk panel besar berwarna merek (biru di tema terang, navy di tema gelap), dan `--draw-*` untuk garis gambar.

**Huruf.** Plus Jakarta Sans saja. Judul memakai tebal 700 dengan jarak huruf sedikit rapat; teks isi memakai tebal 400.

**Skala.** Judul halaman paling besar 3,1rem, judul bagian 1,9rem, teks isi 1rem. Jarak antarbagian memakai `--section`. Halaman harus terasa padat: setiap bagian berisi visual atau informasi, bukan ruang kosong.

**Visual.** Solusi dan produk memakai satu gaya gambar: alas `--mist`, garis luar tebal `--blue-deep`, isi `--art-pale`, dan satu aksen `--blue`. Satu objek besar per gambar, tanpa latar ruangan. Di atas bidang `--night` dengan siluet gedung, alasnya tembus pandang dan garisnya biru muda; warnanya diatur di `Towers.astro`. Digambar sebagai SVG dengan warna token. Teks di dalamnya diambil dari `src/i18n`, jadi ikut dua bahasa. `--alert` dan `--alert-deep` hanya untuk insiden pada gambar produk. Beri keterangan bila data di gambar adalah contoh.

**Latar putih.** Area putih memakai siluet teknologi `src/assets/tech-silhouette.svg` secara otomatis. Warnanya harus tetap sangat muda agar teks di atasnya mudah dibaca.

**Bentuk.** Satu sudut besar (`--bend`) mengikuti ujung garis huruf N. Paling banyak satu sudut per bidang, dan hanya pada bidang besar. Tombol dan input memakai `--radius`.

**Susunan.** Judul di kiri, isi di kanan. Daftar solusi memakai baris, bukan kartu. Bidang gelap khusus untuk produk dan footer.

**Gerak.** Semua ilustrasi bergerak pelan untuk menunjukkan apa yang dikerjakan sistem. Gambar harus tetap lengkap saat diam: gerak berhenti lewat tombol di footer atau bila perangkat meminta gerak minimal. Teks dan tata letak tidak dianimasikan.

**Tautan.** Garis di bawah teks berujung bulat, bukan `text-decoration`. Tebalnya diatur `--bar` (0px menyembunyikan) di `global.css`; menebal saat disorot. Di navigasi garis hanya muncul saat disorot.

**Pratinjau tautan.** `public/brand/share-en.jpg` dan `share-id.jpg` (1200×630, di bawah 300 KB) tampil saat tautan dibagikan. Logo dan slogan harus tetap di dalam kotak tengah 630×630 karena WhatsApp bisa memotongnya. Kalau slogan di hero berubah, gambar ini perlu dibuat ulang.

**Hindari.** Gradasi, kartu dengan ikon, bingkai jendela tiruan, label huruf kapital di atas judul, panah pada tautan, angka atau testimoni yang tidak bisa dibuktikan, serta foto orang dari stok.

**Foto.** Hanya foto gedung di beranda: bernada biru Nacara di hero, dan sebagai siluet samar bernada `--night` di bidang produk (`Towers.astro`). Teks putih di atasnya harus tetap terbaca.

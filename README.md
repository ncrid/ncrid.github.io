# Website Nacara

Situs company profile PT Nalar Cakra Rekacipta (Nacara). Statis, dua bahasa, dibuat dengan [Astro](https://astro.build), dan berjalan di GitHub Pages.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # pemeriksaan tipe + build ke dist/
```

Butuh Node 22.12 atau lebih baru.

## Mengubah isi

| Yang diubah | Lokasi |
|---|---|
| Email, telepon, alamat, tanggal berdiri, media sosial | `src/data/company.ts` |
| Produk | `src/content/products/*.yaml` |
| Solusi | `src/content/solutions/*.yaml` |
| Teks halaman | `src/i18n/id.ts` dan `src/i18n/en.ts` |
| Warna, huruf, jarak | `src/styles/global.css` (aturannya di `DESIGN.md`) |

Bahasa Inggris (default) ada di `/`, bahasa Indonesia di `/id/`. Alamat lama `/en/` dialihkan ke `/`. Build akan gagal bila salah satu terjemahan belum diisi.

## Menambah produk

1. Salin `src/content/products/cexas.yaml`, misalnya menjadi `produk-baru.yaml`. Nama file menjadi alamat halaman: `/products/produk-baru/`.
2. Isi teks `id` dan `en`, lalu atur `order` dan `status` (`development` atau `available`).
3. Bagian `flow`, `detections`, `features`, `groups`, `modules`, `capabilities`, dan `uses` boleh dihapus. Halaman hanya menampilkan bagian yang diisi.
4. Hapus `illustration`, karena gambarnya khusus Cexas. Bila ada gambar, simpan di `public/products/` dan tulis `image: products/nama-file.png`.
5. Hanya satu produk yang memakai `featured: true`. Produk itu mendapat panel besar di beranda, yang lain masuk ke daftar di bawahnya.

Halaman produk, daftar produk, beranda, dan pilihan topik di formulir ikut diperbarui.

## Menayangkan di GitHub Pages

1. Push proyek ke branch `main` pada repositori GitHub.
2. Buka **Settings > Pages**, pilih **Source: GitHub Actions**.
3. Jalankan ulang workflow bila deploy pertama terjadi sebelum langkah 2.

Alamat situs dan sub-folder repositori diatur otomatis oleh workflow. Untuk domain sendiri, isi **Custom domain** di halaman yang sama, lalu jalankan ulang workflow.

## Sementara: halaman "under construction"

Sebelum rilis, pengunjung baru diarahkan ke `src/pages/under-construction.astro` dan masuk lewat tombolnya (atau tombol Enter). Browser mengingatnya, jadi halaman itu hanya muncul sekali. Ini bukan pengaman: siapa pun bisa masuk.

Saat rilis, hapus file itu, skrip `gate` di `src/layouts/Base.astro`, dan filter `/under-construction/` di `astro.config.mjs`.

## Menambah solusi

Salin salah satu file di `src/content/solutions/`, lalu tambahkan gambarnya di `src/components/SolutionArt.astro` dengan nama file yang sama.

## Foto hero

`public/images/hero-towers.webp` berasal dari [Montreal offices](https://commons.wikimedia.org/wiki/File:Montreal_offices_(Unsplash).jpg) karya Floriane Vita, lisensi CC0, dan sudah diberi nada biru.

## Bahan internal

Folder `product_reference/` sengaja tidak ikut ter-push (`.gitignore`), karena repositori GitHub Pages gratis bersifat publik.

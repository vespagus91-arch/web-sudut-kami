# Aset Foto Resmi — Sudut Kami

Letakkan foto asli kedai, minuman, makanan, dan suasana **Sudut Kami** di folder ini (`public/images/sudut-kami/`), lalu aktifkan path-nya di `src/data/site-content.ts` dan `src/data/menu.ts`.

## Format yang Direkomendasikan

- Gunakan format `.webp` atau `.jpg` yang sudah dioptimasi (idealnya `< 300 KB` per foto, kecuali foto hero maksimal `~450 KB`).
- Pertahankan warna natural kopi dan makanan — hindari filter ekstrem.
- Jangan mengunggah foto coffee shop lain atau foto stok sebagai representasi lokasi Sudut Kami.

## Daftar Slot Foto

| Nama File yang Disarankan | Lokasi di Website | Rasio Ideal | Subjek yang Disarankan |
|---|---|---|---|
| `hero.webp` | Hero Section (foto utama) | `4:3` atau `16:10` (landscape, min. `1400px` lebar) | Sajian kopi & makanan unggulan di atas meja, atau sudut utama kedai dengan pencahayaan hangat |
| `menu-kopi.webp` | Menu — Kategori Kopi | `4:5` (portrait) atau `1:1` | Minuman kopi khas Sudut Kami |
| `menu-non-kopi.webp` | Menu — Kategori Non-Kopi | `4:5` atau `1:1` | Minuman non-kopi / signature |
| `menu-makanan.webp` | Menu — Kategori Makanan | `4:5` atau `1:1` | Hidangan utama (maem) yang benar-benar tersedia |
| `menu-camilan.webp` | Menu — Kategori Camilan | `4:5` atau `1:1` | Camilan pendamping kopi |
| `about-space.webp` | Section Tentang Sudut Kami | `4:5` (portrait, min. `1000px`) | Bar kopi, aktivitas penyajian, atau detail ruang interior |
| `atmosphere-01.webp` | Galeri — Slot 1 (Lead wide) | `16:10` (landscape) | Suasana ruang utama Sudut Kami |
| `atmosphere-02.webp` | Galeri — Slot 2 (Portrait) | `3:4` (portrait) | Proses seduh atau detail cangkir kopi |
| `atmosphere-03.webp` | Galeri — Slot 3 (Square) | `1:1` | Hidangan di atas meja |
| `atmosphere-04.webp` | Galeri — Slot 4 (Square) | `1:1` | Detail sudut duduk / arsitektur ruangan |
| `atmosphere-05.webp` | Galeri — Slot 5 (Landscape) | `16:10` | Suasana sore atau malam di kedai |
| `atmosphere-06.webp` | Galeri — Slot 6 (Portrait) | `4:5` | Detail interior atau momen berkumpul |

## Logo & Favicon

- Logo header/footer sudah menggunakan aset pemilik di `public/logo.png` (disalin dari `assets/icon.png`).
- Favicon sudah menggunakan aset pemilik di `public/favicon.png` (disalin dari `assets/favicon.png`).
- Untuk mengganti logo nanti, cukup timpa `public/logo.png` (atau ubah `BRAND.logo.src` di `src/data/site-content.ts` ke format `.svg` bila versi vektor tersedia).

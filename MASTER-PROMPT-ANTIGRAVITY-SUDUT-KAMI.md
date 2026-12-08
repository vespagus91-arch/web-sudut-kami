# MASTER PROMPT — WEBSITE COFFEE SHOP SUDUT KAMI

> Salin seluruh prompt ini ke Antigravity setelah membuka workspace project. Lampirkan juga screenshot referensi desain yang diberikan bersama brief ini apabila Antigravity belum dapat membacanya dari konteks chat.

---

## PERAN DAN TUJUAN

Kamu bertindak sebagai **Senior Product Designer, Art Director, UX Engineer, dan Frontend Developer**. Bangun website resmi untuk coffee shop **Sudut Kami** dengan kualitas visual dan implementasi production-ready.

Jangan berhenti pada proposal, wireframe, atau rekomendasi. Audit workspace, rancang, implementasikan, jalankan project, uji hasilnya, dan perbaiki masalah yang ditemukan.

Website harus terasa seperti website brand coffee shop yang benar-benar dirancang oleh studio digital profesional: punya identitas kuat, fotografi yang menggugah selera, tipografi berkarakter, layout editorial, dan motion yang halus. Hasilnya tidak boleh terlihat seperti template landing page AI.

## WAJIB: BACA SKILL DAN DESIGN SYSTEM

1. Temukan dan baca skill **`AI SLOP`** yang tersedia di environment Antigravity sebelum mulai implementasi. Ikuti panduan skill tersebut sebagai quality-control untuk menghindari hasil generik. Jangan menganggap isi skill; baca instruksi aslinya.
2. Baca file **`Design.md`** di root workspace sampai selesai. File itu adalah sumber kebenaran utama untuk warna, tipografi, layout, komponen, fotografi, motion, dan responsive behavior.
3. Jika `Design.md` belum ada, buat berdasarkan spesifikasi desain yang disediakan dalam prompt ini, lalu gunakan sebagai acuan tunggal.
4. Jika instruksi skill dan project memiliki batasan teknis, pertahankan kompatibilitas project sambil mengikuti prinsip visual di `Design.md`.

## IDENTITAS BRAND

- **Nama:** Sudut Kami
- **Tagline:** Ngopi ro Maem
- **Warna utama:**
  - Hitam: `#121212`
  - Kuning: `#FFD700`
  - Putih: `#E0E0E0`
- **Google Maps:** https://maps.app.goo.gl/Q3Ua5qbKwM7QH2VL6
- **Instagram:** https://www.instagram.com/sudutkamii
- **Bahasa website:** Bahasa Indonesia. Pertahankan tagline “Ngopi ro Maem” persis seperti penulisan pemilik.
- **Deskripsi resmi:** Belum diberikan. Jangan mengarang sejarah, cerita pendiri, menu, harga, jam operasional, fasilitas, nomor telepon, promo, atau klaim brand.
- **Logo:** Akan dimasukkan sendiri oleh pemilik ke workspace. Jangan membuat logo baru, jangan mengganti identitas brand dengan ikon generik, dan jangan membuat logo AI. Siapkan area logo yang mudah diganti dengan file logo asli.

## KONTEKS BRAND DAN INFORMASI YANG HARUS DIVERIFIKASI

Penelusuran publik mengarah ke Sudut Kami di kawasan Bringin, Ngaliyan, Semarang. Ada pemberitaan yang pernah menyebut aktivitas roasting kopi, pilihan kopi Arabika dan Robusta, makanan pendamping, serta ruang komunal. Informasi tersebut hanya konteks awal, bukan jaminan bahwa semua detail masih berlaku sekarang.

Sebelum menampilkan informasi operasional di website:

- Cocokkan titik lokasi dengan tautan Google Maps yang diberikan pemilik.
- Gunakan Instagram resmi sebagai sumber utama untuk foto, menu, aktivitas, suasana, dan informasi terbaru jika kontennya memang dapat diakses.
- Jangan menampilkan harga, jam buka, daftar menu, fasilitas, agenda, atau klaim yang belum dapat diverifikasi.
- Jika informasi belum tersedia, gunakan copy netral atau siapkan placeholder yang jelas untuk diganti pemilik. Jangan tampilkan data contoh seolah-olah fakta.

## REFERENSI VISUAL

Gunakan screenshot referensi yang dilampirkan sebagai inspirasi struktur dan ritme visual, bukan untuk menyalin desain secara literal.

Hal yang perlu diadaptasi:

- Header ringkas dengan brand di kiri dan navigasi di kanan.
- Hero editorial dua kolom: headline kuat di satu sisi, foto utama berukuran besar di sisi lain.
- Foto makanan/minuman ditampilkan besar, berkualitas, dan menjadi fokus emosional halaman.
- Section menu berbentuk kartu yang rapi dan mudah dipindai.
- Section alasan/karakter brand menggunakan layout modular.
- Galeri atau konten unggulan yang memiliki ritme horizontal.
- Beberapa panel promosi/editorial dengan komposisi gambar dan teks yang bergantian.
- Footer yang jelas dengan navigasi, Instagram, dan akses lokasi.

**Jangan mengambil warna krem, sage, atau oranye dari referensi.** Visual Sudut Kami harus dibangun dari hitam, kuning, dan putih sesuai palet resmi. Gunakan komposisi, hierarki, proporsi foto, dan ritme section sebagai inspirasi.

## ARAH KREATIF

Buat identitas digital dengan karakter:

- Bold, warm, contemporary, confident, dan sedikit playful.
- Terasa seperti tempat lokal yang punya karakter, bukan jaringan franchise generik.
- Dominasi latar hitam dengan bidang putih untuk kontras dan kuning sebagai aksen yang terukur.
- Foto asli kedai, kopi, makanan, barista, dan suasana menjadi pusat pengalaman.
- Editorial composition: perpaduan headline besar, whitespace yang terencana, foto dengan crop kuat, dan panel kontras.
- Gunakan bentuk rounded pada foto/kartu secara konsisten, tetapi jangan membuat semua elemen berbentuk pill.
- Prioritaskan estetika dan keterbacaan, bukan dekorasi yang tidak punya fungsi.

## STRUKTUR WEBSITE

Bangun sebagai website coffee shop satu halaman yang terasa lengkap. Buat navigasi anchor yang bekerja menuju section terkait. Struktur dapat disesuaikan berdasarkan konten nyata yang berhasil diverifikasi.

### 1. Header / Navigation

- Area logo di kiri. Buat komponen `BrandLogo` yang menampilkan file logo pemilik jika tersedia.
- Prioritaskan pencarian aset logo di lokasi yang wajar seperti `public/`, `public/images/`, atau folder asset project. Jangan mengganti file logo yang ditemukan.
- Jika logo belum tersedia, tampilkan wordmark teks “Sudut Kami” sebagai fallback minimal, bukan logo buatan.
- Navigasi desktop ringkas: Beranda, Tentang, Menu, Galeri, Lokasi.
- Tombol CTA utama: **Temukan Lokasi** yang membuka Google Maps.
- Mobile navigation berupa drawer/menu yang accessible dan dapat ditutup dengan Escape serta setelah memilih tautan.

### 2. Hero Section

- Hero adalah bagian paling kuat secara visual.
- Gunakan headline editorial yang singkat. Contoh draft yang aman: **“Satu sudut untuk ngopi dan maem.”**
- Tampilkan tagline “Ngopi ro Maem”.
- Sediakan kalimat pendukung sementara yang tidak mengklaim hal yang belum diverifikasi. Contoh: “Temukan Sudut Kami, lalu nikmati waktumu dengan kopi dan hidangan pilihan.” Pemilik dapat mengubah copy ini nanti.
- CTA primer: **Lihat Menu** atau **Jelajahi Sudut Kami**.
- CTA sekunder: **Buka Google Maps**.
- Gunakan satu foto utama yang benar-benar relevan dengan Sudut Kami. Jangan gunakan foto coffee shop lain sebagai foto yang seolah-olah merupakan lokasi ini.
- Komposisikan hero secara asimetris dengan image panel besar dan radius yang khas.

### 3. Menu / Pilihan Sudut Kami

- Buat section menu yang menjadi titik masuk mudah untuk melihat pilihan minuman dan makanan.
- Kategori dapat disiapkan sebagai struktur UI (misalnya Kopi, Non-Kopi, Makanan, Camilan), tetapi tampilkan hanya kategori yang dapat dikonfirmasi dari sumber resmi/pemilik.
- Jangan mengarang nama produk, deskripsi bahan, harga, ukuran, atau label “best seller”.
- Pisahkan data menu ke satu file/config agar pemilik bisa memperbaruinya tanpa mengubah komponen UI.
- Selama data menu resmi belum tersedia, jangan tampilkan harga palsu. Gunakan CTA “Lihat pilihan di Instagram” atau status netral yang jelas.

### 4. About / Cerita Sudut Kami

- Buat section editorial yang memperkenalkan Sudut Kami.
- Karena deskripsi resmi belum diberikan, buat copy awal yang pendek dan netral. Tandai di data konten dengan TODO agar mudah diganti.
- Klaim seperti roasting sendiri, jenis biji kopi, fasilitas, live music, komunitas, board game, atau kapasitas tempat hanya boleh dipublikasikan setelah diverifikasi melalui sumber resmi yang masih relevan atau dikonfirmasi pemilik.
- Jangan membuat testimoni, jumlah pelanggan, angka penjualan, atau penghargaan palsu.

### 5. Atmosphere / Gallery

- Buat galeri visual dengan 4–8 slot gambar yang fleksibel.
- Foto harus menunjukkan suasana, makanan/minuman, detail interior, atau aktivitas Sudut Kami yang sebenarnya.
- Gunakan layout editorial/asimetris, bukan grid seragam yang terasa seperti template.
- Sediakan alt text deskriptif untuk setiap gambar.
- Klik gambar dapat membuka lightbox sederhana jika memang berguna; pastikan keyboard accessible.

### 6. Location Section

- Tampilkan CTA lokasi yang jelas dan menonjol.
- Tautkan tombol dan card lokasi ke URL Google Maps persis dari brief: https://maps.app.goo.gl/Q3Ua5qbKwM7QH2VL6
- Jangan membuat koordinat, alamat detail, jarak, rute, atau peta embed berdasarkan tebakan.
- Jika alamat persis dan embed URL dapat diverifikasi dari pin, tampilkan peta. Jika tidak, gunakan panel lokasi yang menarik dengan tombol **Buka di Google Maps**.
- Sertakan teks lokasi hanya sampai tingkat detail yang telah terverifikasi.

### 7. Instagram / Social Proof

- Tampilkan CTA menuju Instagram resmi: https://www.instagram.com/sudutkamii
- Bisa ada section “Ikuti cerita Sudut Kami” dengan visual dari postingan resmi yang diizinkan untuk digunakan.
- Jangan mengarang jumlah followers, komentar, rating, testimoni, atau postingan.
- Jika embed Instagram tidak bisa diakses tanpa login, gunakan CTA link biasa. Jangan membuat embed palsu atau scraping endpoint privat.

### 8. Footer

- Brand name dan tagline.
- Tautan navigasi yang benar-benar berfungsi.
- Instagram resmi.
- Google Maps resmi.
- Copyright tahun berjalan yang dihasilkan secara dinamis.
- Jangan menambahkan nomor telepon atau email yang belum diberikan.

## ATURAN PENGGUNAAN FOTO DAN ASSET INSTAGRAM

Coba periksa profil dan posting Instagram resmi yang diberikan apabila dapat diakses secara publik.

Urutan prioritas aset:

1. Foto asli yang disediakan pemilik di workspace.
2. Foto dari akun Instagram resmi Sudut Kami yang dapat diakses secara publik dan memang diizinkan untuk digunakan.
3. Foto resmi lain dari kanal milik Sudut Kami yang dapat diverifikasi.
4. Jika belum ada foto yang bisa dipakai, buat visual placeholder yang jelas sebagai placeholder, bukan foto palsu yang diklaim sebagai lokasi Sudut Kami.

Ketentuan:

- Jangan melewati login, paywall, proteksi teknis, atau akses privat Instagram.
- Jangan melakukan scraping endpoint privat atau menyalin konten pihak ketiga tanpa izin.
- Hindari hotlink foto yang rawan hilang. Simpan aset lokal di `public/images/sudut-kami/` bila penggunaannya diizinkan.
- Jangan menggunakan foto coffee shop lain sebagai representasi Sudut Kami.
- Jangan membuat foto AI lalu menyajikannya sebagai foto asli kedai atau menu.
- Jika foto AI dipakai sebagai ilustrasi sementara, tandai di kode/data sebagai `placeholder` dan jangan tampilkan sebagai dokumentasi tempat nyata.
- Buat `public/images/sudut-kami/README.md` yang menjelaskan slot foto dan rekomendasi rasio jika folder asset belum terisi.

## MOTION DAN INTERAKSI

Gunakan animasi untuk menambah kualitas pengalaman, bukan untuk mengalihkan perhatian.

Motion yang diharapkan:

- Hero: entrance yang halus pada headline dan foto, dengan stagger pendek.
- Scroll reveal: section dan kartu muncul dengan opacity + sedikit translate, dipicu ketika masuk viewport.
- Image interaction: subtle scale pada hover, tanpa zoom berlebihan.
- Button: transisi warna, border, dan posisi yang responsif.
- Navigasi: menu mobile dengan transisi cepat dan jelas.
- Gallery: transisi lightbox yang lembut jika dibuat.
- Optional: parallax sangat ringan pada foto hero jika performa tetap baik.

Aturan motion:

- Gunakan library Motion yang sesuai dengan stack dan versi project; bila belum ada, gunakan `motion`/Motion for React atau solusi ringan yang kompatibel.
- Jangan memasang banyak library animasi untuk efek yang sama.
- Hormati `prefers-reduced-motion` dan sediakan fallback tanpa animasi.
- Jangan menggunakan scroll hijacking, cursor custom yang mengganggu, animasi looping tanpa fungsi, atau semua elemen bergerak terus-menerus.
- Hindari animasi yang membuat teks terlambat terbaca atau CTA sulit diklik.

## ICONOGRAPHY

- Gunakan **Lucide** melalui `lucide-react` jika project menggunakan React.
- Ikon harus konsisten: umumnya 18–22 px untuk UI dan 24 px untuk fitur.
- Gunakan ikon hanya saat membantu pemahaman (lokasi, Instagram, menu, panah, close, navigasi).
- Jangan gunakan emoji sebagai ikon UI.
- Jangan menggambar ikon dengan karakter teks atau memakai kumpulan icon style yang berbeda.

## PERSYARATAN TEKNIS

1. Audit project terlebih dahulu: framework, package manager, struktur folder, dependencies, linting, routing, dan cara menjalankan project.
2. Pertahankan stack yang sudah ada. Jangan menginisialisasi ulang atau mengganti framework tanpa alasan teknis yang kuat.
3. Jika workspace kosong, gunakan stack modern yang sederhana dan maintainable. Default yang disarankan: React + TypeScript + Vite, styling sesuai kebutuhan project, Motion for React untuk animasi, dan Lucide untuk ikon.
4. Pisahkan data konten/menu dari komponen UI.
5. Buat komponen reusable untuk header, tombol, section heading, menu card, gallery, CTA lokasi, dan footer.
6. Jangan menambahkan backend, database, sistem booking, pembayaran, atau dashboard admin karena belum diminta.
7. Semua tombol dan tautan harus mempunyai aksi yang nyata. Jangan meninggalkan tombol dummy.
8. Semua external links yang membuka tab baru harus memakai `target="_blank"` dan `rel="noopener noreferrer"`.
9. Gunakan semantic HTML, label, alt text, focus state, dan keyboard navigation.
10. Pastikan tidak ada horizontal overflow pada mobile.
11. Optimalkan ukuran gambar, gunakan responsive image/format modern jika memungkinkan, lazy-load gambar di bawah fold, dan jangan lazy-load hero image utama.
12. Tambahkan metadata SEO dasar: title, description yang netral, Open Graph, favicon placeholder (logo dapat diganti pemilik), dan bahasa dokumen `id`.
13. Jangan menampilkan informasi yang tidak tersedia hanya untuk membuat halaman terlihat penuh.

## STRUKTUR DATA DAN ASSET YANG DISARANKAN

Sesuaikan dengan struktur project yang sudah ada, tetapi usahakan pengelompokan seperti ini:

```text
src/
  components/
    BrandLogo
    SiteHeader
    MobileNavigation
    HeroSection
    MenuSection
    AboutSection
    GallerySection
    LocationSection
    InstagramSection
    SiteFooter
    SectionHeading
  data/
    site-content
    menu
  styles/
  pages/ atau app/
public/
  images/
    sudut-kami/
      README.md
      hero.*
      menu-01.*
      menu-02.*
      atmosphere-01.*
      atmosphere-02.*
  logo.* (jika pemilik menambahkannya)
Design.md
```

Jangan memaksakan struktur ini jika project sudah punya konvensi yang lebih baik.

## COPYWRITING

- Gunakan Bahasa Indonesia yang natural dan tidak terlalu formal.
- Pertahankan ungkapan “Ngopi ro Maem”.
- Tulis seperti brand coffee shop lokal yang ramah dan percaya diri.
- Hindari kalimat marketing kosong seperti “pengalaman tak terlupakan”, “surga bagi pecinta kopi”, “destinasi sempurna”, “lebih dari sekadar”, atau frasa generik sejenis.
- Jangan mengklaim kualitas “terbaik”, “nomor satu”, “paling murah”, atau “paling terkenal”.
- Jangan membuat cerita sejarah atau asal-usul brand tanpa sumber.
- Buat semua teks mudah diubah melalui satu sumber data.

## RESPONSIVE DESIGN

Website harus dirancang dari mobile terlebih dahulu, lalu dikembangkan ke tablet dan desktop.

- Mobile: hero menjadi satu kolom dengan headline tetap kuat; CTA mudah disentuh; menu bisa digeser secara horizontal hanya jika affordance-nya jelas; hindari teks terlalu kecil.
- Tablet: pertahankan proporsi editorial dengan komposisi yang tidak sesak.
- Desktop: gunakan whitespace dan skala tipografi besar; jangan sekadar memperbesar layout mobile.
- Uji setidaknya pada lebar 360 px, 390 px, 768 px, 1024 px, dan 1440 px.

## SEO, ACCESSIBILITY, DAN QUALITY CONTROL

- Gunakan satu H1 yang jelas.
- Hierarki heading harus logis.
- Kontras teks dan kontrol harus memadai.
- Semua gambar informatif memiliki alt text; gambar dekoratif menggunakan alt kosong.
- Semua interaksi dapat digunakan dengan keyboard.
- Tambahkan `aria-label` pada tombol ikon tanpa teks.
- Pastikan focus ring terlihat.
- Hormati reduced motion.
- Hindari layout shift dengan menentukan rasio/ukuran gambar.
- Periksa console error dan warning yang relevan.
- Jalankan lint/typecheck/build yang tersedia.

## WORKFLOW IMPLEMENTASI

Lakukan pekerjaan dalam urutan berikut, tanpa berhenti meminta persetujuan di setiap tahap:

1. **Audit:** baca project, skill `AI SLOP`, `Design.md`, dan semua asset yang sudah tersedia.
2. **Asset review:** periksa apakah logo/foto asli tersedia. Coba akses Instagram resmi secara wajar; jika terhalang, catat bahwa aset belum bisa diambil dan siapkan slot lokal.
3. **Content model:** buat data terpusat untuk brand, navigasi, menu, galeri, lokasi, dan tautan sosial. Tandai semua data yang menunggu konfirmasi.
4. **Design foundation:** implementasikan token warna, font, container, spacing, button, card, image treatment, dan motion sesuai `Design.md`.
5. **Build:** implementasikan seluruh section dan interaksi yang diminta.
6. **Responsive pass:** uji layout di seluruh breakpoint utama.
7. **Motion pass:** uji entrance, scroll reveal, hover, mobile navigation, serta reduced-motion.
8. **QA:** jalankan lint, typecheck, build, dan test yang tersedia. Perbaiki error sebelum selesai.
9. **Handover:** ringkas file utama yang dibuat/diubah, cara menjalankan project, asset yang masih dibutuhkan dari pemilik, dan informasi bisnis yang masih menunggu konfirmasi.

## KRITERIA HASIL AKHIR

Website dinyatakan siap untuk review jika:

- Identitas Sudut Kami langsung terbaca dalam beberapa detik.
- Palet hitam-kuning-putih konsisten dan tidak tergeser oleh warna lain.
- Layout punya karakter editorial dan mengambil inspirasi komposisi dari screenshot referensi.
- Foto asli menjadi fokus; tidak ada foto kedai lain yang disalahartikan sebagai Sudut Kami.
- Logo dapat diganti dengan file asli tanpa mengubah layout.
- Navigasi, CTA Maps, dan Instagram bekerja.
- Tidak ada harga, menu, jam buka, fasilitas, atau klaim palsu.
- Motion terasa halus, tidak berlebihan, dan mendukung reduced-motion.
- Lucide digunakan secara konsisten, tanpa emoji sebagai ikon UI.
- Tampilan mobile sama seriusnya dengan desktop.
- Tidak ada error build atau interaksi utama yang rusak.
- Kode dan data mudah dipelihara.

**Mulai dengan audit workspace dan baca semua panduan wajib. Setelah itu langsung implementasikan website sampai dapat dijalankan dan diuji. Jangan hanya memberikan rencana.**

---

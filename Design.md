# Design System — Sudut Kami

**Status:** Initial design direction  
**Brand:** Sudut Kami  
**Tagline:** Ngopi ro Maem  
**Primary palette:** `#121212` · `#FFD700` · `#E0E0E0`

Dokumen ini adalah sumber kebenaran visual untuk seluruh halaman dan komponen website Sudut Kami. Setiap implementasi, revisi, dan penambahan halaman harus mengikuti aturan di sini. Jika ingin mengubah arah desain, perbarui dokumen ini terlebih dahulu.

---

## 1. Brand Character

### Personality

- **Bold:** punya kontras dan kehadiran visual yang kuat.
- **Warm:** mengundang orang untuk mampir, ngopi, dan makan.
- **Local:** terasa punya karakter tempat, bukan template franchise.
- **Contemporary:** modern dan rapi tanpa kehilangan kesan santai.
- **Playful, but controlled:** aksen berani boleh muncul, tetapi tidak kekanak-kanakan.

### Brand expression

“Ngopi ro Maem” adalah ekspresi utama brand. Pertahankan penulisan ini secara konsisten. Tone of voice harus natural, akrab, singkat, dan percaya diri.

### Design principle

**A strong black canvas, a sharp yellow accent, and real food-and-place photography.**

Website harus menjual suasana melalui gambar, komposisi, dan hierarki konten. Jangan mengandalkan dekorasi atau kalimat promosi yang berlebihan.

---

## 2. Visual Reference Direction

Gunakan screenshot referensi coffee shop yang diberikan pemilik untuk memahami:

- header ringkas;
- hero dua kolom dengan foto besar;
- headline yang kuat;
- menu dalam kartu visual;
- section keunggulan;
- galeri horizontal/editorial;
- panel konten promosi;
- footer yang terstruktur.

Adaptasi ke identitas Sudut Kami. **Jangan menyalin palet krem, sage, dan oranye pada referensi.** Jangan menyalin teks, foto, logo, maupun layout secara pixel-perfect.

---

## 3. Color System

### Core colors

| Token | Value | Usage |
|---|---|---|
| `color.bg` | `#121212` | Latar utama |
| `color.surface` | `#1B1B1B` | Kartu dan panel utama |
| `color.surface-raised` | `#242424` | Panel elevated, dropdown, mobile menu |
| `color.accent` | `#FFD700` | CTA utama, highlight, garis aksen, detail interaktif |
| `color.text` | `#E0E0E0` | Teks utama di atas latar gelap |
| `color.text-muted` | `rgba(224,224,224,0.68)` | Teks sekunder |
| `color.text-subtle` | `rgba(224,224,224,0.48)` | Metadata dan label tambahan |
| `color.border` | `rgba(224,224,224,0.14)` | Border halus |
| `color.accent-soft` | `rgba(255,215,0,0.12)` | Latar aksen yang sangat ringan |
| `color.accent-border` | `rgba(255,215,0,0.42)` | Border aksen |
| `color.overlay` | `rgba(0,0,0,0.58)` | Overlay foto/lightbox |

Warna surface, border, dan teks muted adalah turunan dari tiga warna resmi, bukan warna brand baru.

### Color rules

- Hitam `#121212` menjadi warna dasar utama.
- Kuning `#FFD700` adalah aksen, bukan warna untuk mengisi semua section.
- Putih `#E0E0E0` digunakan untuk teks dan bidang kontras.
- Jangan menambah warna brand seperti hijau, merah, biru, ungu, atau oranye.
- Jangan menggunakan gradient neon atau gradient multiwarna.
- Foto dapat memiliki warna natural; jangan memberi tint yang mengubah warna makanan secara drastis.
- Pastikan teks kuning/putih mempunyai kontras yang cukup terhadap latar.

### Recommended balance

Gunakan hitam sebagai fondasi mayoritas halaman, putih sebagai bidang kontras sesekali, dan kuning pada titik fokus seperti CTA, nomor/label section, divider, atau highlight kata. Jangan membuat seluruh halaman menjadi kuning.

---

## 4. Typography

### Font direction

Gunakan pasangan:

- **Headings:** `Space Grotesk` — karakter modern, tegas, sedikit editorial.
- **Body/UI:** `DM Sans` — bersih dan mudah dibaca.

Jika font remote tidak tersedia atau project tidak mengizinkan external font, gunakan fallback `Arial, sans-serif` atau font sans-serif sistem. Jangan membuat font loading menghambat render.

### Type scale

Nilai dapat disesuaikan secara fluid dengan `clamp()`.

| Role | Desktop guidance | Weight | Notes |
|---|---:|---:|---|
| Display / H1 | 64–88 px | 600–700 | Maksimal 3 baris pada desktop |
| H2 | 42–56 px | 600–700 | Heading section |
| H3 | 24–32 px | 600 | Judul kartu/feature |
| H4 | 18–22 px | 600 | Subsection |
| Body large | 18–20 px | 400–500 | Lead paragraph |
| Body | 15–17 px | 400 | Teks utama |
| Small | 13–14 px | 400–500 | Metadata |
| Eyebrow | 11–12 px | 600–700 | Uppercase / letter spacing |

### Typography rules

- Headline harus memiliki line-height rapat, sekitar 0.98–1.12.
- Body text gunakan line-height sekitar 1.5–1.7.
- Batasi lebar paragraf agar nyaman dibaca.
- Hindari uppercase untuk semua kalimat.
- Gunakan italic hanya sebagai aksen kecil, bukan gaya utama.
- Jangan mencampur lebih dari dua keluarga font.

---

## 5. Layout & Grid

### Container

- Max content width: `1240px` sampai `1320px`.
- Desktop side padding: `clamp(24px, 5vw, 80px)`.
- Tablet side padding: `24px` sampai `32px`.
- Mobile side padding: `18px` sampai `22px`.
- Center content dengan margin auto.

### Grid

- Desktop: 12-column conceptual grid.
- Tablet: 8-column conceptual grid.
- Mobile: 4-column conceptual grid.
- Gap desktop: 20–28 px.
- Gap mobile: 12–16 px.

### Spacing scale

Gunakan kelipatan 4 atau 8 px secara konsisten.

| Token | Value |
|---|---:|
| `space.1` | 4 px |
| `space.2` | 8 px |
| `space.3` | 12 px |
| `space.4` | 16 px |
| `space.5` | 24 px |
| `space.6` | 32 px |
| `space.7` | 48 px |
| `space.8` | 64 px |
| `space.9` | 88 px |
| `space.10` | 112 px |

Jarak antar-section desktop umumnya 88–120 px, tablet 64–88 px, dan mobile 56–72 px.

### Section rhythm

Variasikan pola layout agar halaman punya ritme:

1. Hero asimetris.
2. Menu card row/grid.
3. About editorial split.
4. Feature/highlight strip.
5. Gallery dengan komposisi tidak seragam.
6. Location/Instagram CTA panel.
7. Footer.

Jangan memakai pola kartu identik di setiap section.

---

## 6. Shape, Border & Elevation

### Radius

| Token | Value | Usage |
|---|---:|---|
| `radius.sm` | 8 px | Tag, input kecil |
| `radius.md` | 14 px | Tombol, elemen UI |
| `radius.lg` | 20 px | Menu card, panel |
| `radius.xl` | 28 px | Foto hero, section panel |
| `radius.pill` | 999 px | Chip atau button pill tertentu |

Tidak semua elemen harus rounded. Gunakan radius besar pada fotografi/panel besar, radius sedang pada cards, dan pill hanya pada komponen yang sesuai.

### Border

- Gunakan border 1 px dengan `color.border`.
- Border kuning hanya pada state aktif/hover yang membutuhkan perhatian.
- Hindari border tebal di sekeliling semua kartu.

### Shadow

- Gunakan shadow sangat halus dan gelap.
- Jangan memakai glow kuning yang besar.
- Kedalaman lebih baik dibangun melalui kontras surface dan layering, bukan shadow berlebihan.

---

## 7. Photography & Image Treatment

Fotografi adalah aset visual paling penting setelah identitas warna.

### Priority

1. Foto asli Sudut Kami dari pemilik/workspace.
2. Foto dari Instagram resmi yang dapat diakses dan penggunaannya diizinkan.
3. Foto resmi lain milik brand yang dapat diverifikasi.
4. Placeholder lokal yang ditandai jelas sampai aset asli tersedia.

### Image subjects

- minuman kopi dan non-kopi;
- makanan yang benar-benar tersedia;
- detail proses penyajian;
- ruang/interior asli;
- suasana pengunjung atau aktivitas yang memang diizinkan untuk dipublikasikan.

### Composition

- Hero: gunakan foto landscape atau horizontal crop dengan subjek jelas.
- Menu: square atau 4:5.
- Gallery: gabungkan landscape, portrait, dan square secara terencana.
- Jaga subjek makanan/minuman agar tidak terpotong secara tidak sengaja.
- Gunakan `object-position` per foto bila diperlukan.
- Gunakan overlay gelap hanya saat teks diletakkan di atas gambar.
- Jangan menambahkan filter yang membuat kopi/makanan tampak tidak natural.

### Asset handling

- Simpan aset lokal di `public/images/sudut-kami/` jika hak penggunaan mengizinkan.
- Gunakan nama file yang jelas: `hero-interior`, `coffee-featured`, `food-featured`, `atmosphere-01`, dan seterusnya.
- Jangan hotlink foto dari akun atau situs lain.
- Jangan pernah menyajikan gambar AI sebagai foto dokumentasi asli Sudut Kami.
- Jika memakai gambar ilustrasi sementara, tandai sebagai placeholder pada data dan dokumentasi.

---

## 8. Iconography

- Library: **Lucide** (`lucide-react` pada React).
- Stroke style konsisten, umumnya 1.75–2 px.
- Ukuran umum: 18 px, 20 px, 24 px.
- Gunakan ikon untuk fungsi yang jelas: MapPin, Instagram, Menu, ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, X, Clock (hanya jika jam operasional sudah terverifikasi).
- Jangan memakai emoji sebagai ikon.
- Jangan menggunakan ilustrasi ikon dari banyak library yang berbeda.
- Ikon dekoratif harus memiliki tujuan; jangan menambahkan ikon hanya untuk mengisi ruang.

---

## 9. Components

### Header

- Tinggi desktop guidance: 76–92 px.
- Logo/wordmark di kiri.
- Navigasi di kanan atau tengah-kanan.
- CTA Maps menjadi aksen kuning.
- Header dapat sticky dengan background hitam semi-solid dan border bawah halus.
- Mobile menggunakan menu toggle Lucide dengan state dan accessibility yang benar.

### Buttons

**Primary:**
- Background kuning.
- Teks hitam.
- Border transparan.
- Hover sedikit lebih terang/gelap atau bergerak naik 1–2 px.

**Secondary:**
- Background transparan atau surface gelap.
- Border halus putih.
- Teks putih.

**Text link:**
- Teks putih/kuning.
- Arrow Lucide opsional.
- Underline atau perubahan warna saat hover.

Semua tombol memiliki focus-visible state, hover state, active state, dan disabled state bila relevan.

### Cards

- Surface gelap atau panel putih kontras.
- Foto harus menjadi elemen dominan.
- Teks ringkas: eyebrow, title, supporting text, optional CTA.
- Jangan memasukkan terlalu banyak metadata ke kartu.
- Hover tidak boleh mengubah ukuran layout secara tiba-tiba.

### Section heading

- Eyebrow kecil/nomor section opsional dengan warna kuning.
- Heading besar dan tegas.
- Supporting copy maksimal 2–3 baris bila memungkinkan.

### Logo slot

- Komponen logo harus menerima asset dari pemilik.
- Prioritaskan file vector jika tersedia.
- Pertahankan aspect ratio dan clear space.
- Jangan memberi filter yang mengubah warna logo asli.
- Fallback wordmark teks “Sudut Kami” hanya sementara.

---

## 10. Motion System

Motion harus terasa tactile, calm, dan purposeful.

### Motion tokens

| Token | Duration | Use |
|---|---:|---|
| `motion.fast` | 140–180 ms | Hover, icon, button |
| `motion.base` | 220–320 ms | Menu, card, small reveal |
| `motion.slow` | 450–700 ms | Section entrance, hero |

### Easing

Gunakan easing ease-out yang halus. Hindari bounce berlebihan atau spring yang terasa seperti aplikasi game.

### Approved motion

- Hero headline dan image entrance dengan stagger singkat.
- Scroll reveal dengan opacity + translateY ringan.
- Card image scale tipis saat hover.
- Button background/border transition.
- Mobile nav slide/fade.
- Gallery lightbox fade/scale sederhana.
- Parallax tipis hanya jika tidak mengurangi performa.

### Motion restrictions

- Respect `prefers-reduced-motion`.
- Tidak ada scroll hijacking.
- Tidak ada infinite marquee kecuali benar-benar dibutuhkan dan dapat dihentikan.
- Tidak ada animasi looping yang tidak punya fungsi.
- Jangan animasikan semua elemen sekaligus.
- Jangan membuat entrance animation terlalu lambat.
- Konten utama dan CTA harus tetap usable tanpa animasi.

---

## 11. Responsive Rules

### Breakpoints guidance

| Name | Width |
|---|---:|
| Small mobile | 360 px – 389 px |
| Mobile | 390 px – 767 px |
| Tablet | 768 px – 1023 px |
| Laptop | 1024 px – 1279 px |
| Desktop | 1280 px ke atas |

Breakpoints dapat mengikuti framework project selama hasil visual memenuhi kebutuhan berikut.

### Mobile

- Hero satu kolom; headline tidak terlalu kecil.
- Foto utama tampil besar dan tidak terjepit.
- Navigasi memakai menu mobile.
- CTA memiliki area sentuh yang nyaman.
- Card bisa menjadi stack atau horizontal scroll yang jelas.
- Jangan menyembunyikan informasi penting hanya demi estetika.
- Jangan membuat horizontal overflow pada body.

### Tablet

- Gunakan komposisi dua kolom jika ruang memungkinkan.
- Jaga jarak antar card dan keterbacaan.
- Jangan membuat hero tampak seperti versi desktop yang dipadatkan.

### Desktop

- Gunakan whitespace lebih luas.
- Headline dan foto hero harus seimbang.
- Pertahankan max-width konten.
- Hindari semua konten memenuhi lebar layar.

---

## 12. Content & Voice Rules

- Bahasa utama: Indonesia.
- Tagline: **Ngopi ro Maem**.
- Tone: akrab, santai, percaya diri, dan tidak berlebihan.
- Hindari copywriting generik khas AI.
- Jangan memakai klaim yang tidak terverifikasi.
- Jangan membuat menu, harga, jam buka, fasilitas, testimoni, rating, nomor telepon, atau data bisnis.
- Konten sementara harus ditandai di data source dengan `TODO: konfirmasi pemilik`.
- Semua copy sebaiknya berada di satu file content/config sehingga pemilik mudah mengubahnya.

---

## 13. Accessibility & Performance

- Gunakan semantic HTML.
- Gunakan satu H1 utama.
- Pastikan kontras memenuhi standar aksesibilitas yang wajar.
- Sediakan keyboard focus yang terlihat.
- Navigasi dapat dioperasikan dengan keyboard.
- Tombol icon-only memiliki aria-label.
- Foto informatif memiliki alt text yang sesuai.
- Tentukan rasio/ukuran gambar agar layout tidak bergeser.
- Lazy-load foto di bawah fold; jangan lazy-load hero image utama.
- Gunakan ukuran dan format gambar yang sesuai.
- Hormati reduced motion.
- Hindari dependency yang tidak diperlukan.

---

## 14. Anti-Pattern / Do Not Use

Jangan gunakan:

- template SaaS/dashboard untuk website coffee shop;
- gradient ungu/biru atau glow neon;
- glassmorphism berlebihan;
- bento grid yang dipaksakan pada semua section;
- terlalu banyak floating badges, blobs, pills, dan dekorasi;
- ikon emoji;
- ilustrasi AI generik sebagai pengganti foto kedai;
- foto stock coffee shop lain seolah-olah Sudut Kami;
- angka statistik atau testimoni palsu;
- card dengan struktur identik dari awal sampai akhir halaman;
- semua teks rata tengah tanpa alasan;
- animasi yang terus bergerak tanpa tujuan;
- tombol yang tidak bekerja;
- copywriting generik seperti “pengalaman tak terlupakan”, “surga pecinta kopi”, “lebih dari sekadar”, atau “destinasi sempurna”.

---

## 15. Content Readiness Checklist

Sebelum website dianggap siap dipublikasikan, pastikan pemilik telah mengonfirmasi:

- [ ] Logo resmi.
- [ ] Deskripsi resmi Sudut Kami.
- [ ] Foto hero/interior asli.
- [ ] Foto minuman dan makanan yang benar-benar dijual.
- [ ] Kategori dan nama menu.
- [ ] Harga menu (jika ingin ditampilkan).
- [ ] Jam operasional.
- [ ] Alamat yang tampil di website sesuai pin Google Maps.
- [ ] Fasilitas/aktivitas yang boleh dipromosikan.
- [ ] Kontak resmi selain Instagram (jika ingin ditampilkan).

---

## 16. Change Control

Setiap perubahan visual utama harus tetap menjaga:

1. Palet tiga warna brand.
2. Penggunaan foto asli sebagai fokus.
3. Tipografi yang tegas dan mudah dibaca.
4. Layout editorial yang tidak generik.
5. Motion yang ringan dan aksesibel.
6. Konten yang jujur dan dapat diverifikasi.

Jika penambahan komponen baru diperlukan, tentukan terlebih dahulu token, state, responsive behavior, dan aturan motion-nya agar konsistensi tetap terjaga.

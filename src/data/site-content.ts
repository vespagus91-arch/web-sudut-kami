export interface NavItem {
  label: string;
  href: string;
}

export interface MediaAsset {
  id: string;
  /** Kosongkan (null) bila foto asli belum tersedia di public/images/sudut-kami/ */
  src: string | null;
  alt: string;
  /** Wajib true selama masih menggunakan slot placeholder */
  isPlaceholder: boolean;
  /** Informasi untuk pemilik saat mengganti foto asli */
  slotCode: string;
  slotTitle: string;
  slotHint: string;
  recommendedFile: string;
  recommendedRatio: string;
  objectPosition?: string;
}

export interface BrandPillar {
  id: string;
  icon: 'coffee' | 'utensils' | 'map-pin' | 'instagram';
  title: string;
  description: string;
  needsOwnerReview?: boolean;
}

export interface GalleryItem extends MediaAsset {
  caption: string;
  layout: 'wide' | 'tall' | 'square';
}

export const BRAND = {
  name: 'Sudut Kami',
  tagline: 'Ngopi ro Maem',
  logo: {
    /**
     * Aset logo resmi pemilik disalin dari assets/icon.png ke public/logo.png.
     * Pemilik dapat mengganti file public/logo.png atau mengarahkannya ke file .svg.
     */
    src: '/logo.png',
    alt: 'Logo Sudut Kami — Ngopi ro Maem',
    width: 3364,
    height: 536,
  },
  links: {
    googleMaps: 'https://maps.app.goo.gl/Q3Ua5qbKwM7QH2VL6',
    instagram: 'https://www.instagram.com/sudutkamii',
    instagramHandle: '@sudutkamii',
  },
  location: {
    /** Terverifikasi dari tautan pin Google Maps resmi pemilik */
    pinName: 'SUDUT KAMI',
    area: 'Bringin, Ngaliyan, Semarang',
    coordinates: {
      lat: -6.9981091,
      lng: 110.3399003,
    },
    embedUrl:
      'https://maps.google.com/maps?q=-6.9981091,110.3399003&z=16&output=embed',
    /** TODO: konfirmasi pemilik untuk alamat jalan lengkap & patokan resmi */
    addressNote:
      'Titik lokasi tepat dan petunjuk arah tersedia langsung melalui pin Google Maps resmi Sudut Kami.',
    /** TODO: konfirmasi pemilik untuk jam operasional terbaru */
    hoursNote:
      'Jam buka terbaru dapat dicek melalui Google Maps atau Instagram @sudutkamii.',
  },
} as const;

export const NAVIGATION: NavItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Menu', href: '#menu' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Lokasi', href: '#lokasi' },
];

export const HERO_CONTENT = {
  eyebrow: 'Ngopi ro Maem · Bringin, Semarang',
  /** TODO: konfirmasi pemilik bila ingin mengubah headline utama */
  headlineStart: 'Satu sudut untuk',
  headlineAccent: 'ngopi dan maem.',
  /** TODO: konfirmasi pemilik untuk kalimat pembuka resmi */
  description:
    'Temukan Sudut Kami di kawasan Bringin, Ngaliyan. Ruang lokal untuk duduk santai, pesan kopi, dan menikmati hidangan bersama tanpa terburu-buru.',
  primaryCta: {
    label: 'Lihat Pilihan Menu',
    href: '#menu',
  },
  secondaryCta: {
    label: 'Buka Google Maps',
    href: BRAND.links.googleMaps,
  },
  media: {
    id: 'hero-main',
    src: null,
    alt: 'Slot foto utama Sudut Kami — sajian kopi, makanan, atau sudut ruang kedai',
    isPlaceholder: true,
    slotCode: 'FRAME 00 · HERO',
    slotTitle: 'Foto Utama Sudut Kami',
    slotHint: 'Sajian kopi & hidangan di meja, atau sudut ruang utama kedai.',
    recommendedFile: 'public/images/sudut-kami/hero.webp',
    recommendedRatio: '4:3 / 16:10',
    objectPosition: 'center center',
  } satisfies MediaAsset,
};

/**
 * Empat karakter ringkas untuk panel kontras.
 * TODO: konfirmasi pemilik agar sesuai layanan & suasana terkini.
 */
export const BRAND_PILLARS: {
  eyebrow: string;
  heading: string;
  items: BrandPillar[];
} = {
  eyebrow: 'Karakter Sudut Kami',
  heading: 'Sederhana, akrab, dan apa adanya.',
  items: [
    {
      id: 'ngopi',
      icon: 'coffee',
      title: 'Ngopi',
      description:
        'Pilihan minuman kopi dan non-kopi untuk menemani obrolan maupun waktu kerja santai.',
      needsOwnerReview: true,
    },
    {
      id: 'maem',
      icon: 'utensils',
      title: 'Ro Maem',
      description:
        'Hidangan pendamping dan menu makan agar tidak perlu pindah tempat saat lapar datang.',
      needsOwnerReview: true,
    },
    {
      id: 'lokal',
      icon: 'map-pin',
      title: 'Di Sudut Bringin',
      description:
        'Berada di kawasan Bringin, Ngaliyan, Semarang dan mudah ditemukan lewat pin Google Maps.',
      needsOwnerReview: true,
    },
    {
      id: 'terbuka',
      icon: 'instagram',
      title: 'Update di Instagram',
      description:
        'Kabar harian, menu yang sedang tersedia, dan suasana terbaru dibagikan lewat @sudutkamii.',
      needsOwnerReview: true,
    },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: '02 / Tentang',
  /** TODO: konfirmasi pemilik untuk cerita resmi brand */
  heading: 'Ruang singgah dengan ritme lokal.',
  paragraphs: [
    'Sudut Kami hadir dengan semangat sederhana: Ngopi ro Maem. Tempat untuk mampir setelah aktivitas, bertemu teman, atau sekadar mengambil jeda di kawasan Bringin, Ngaliyan.',
    'Bagian ini disiapkan sebagai pengantar awal dan dapat diperbarui kapan saja dengan cerita resmi, perjalanan kedai, maupun detail layanan yang ingin ditonjolkan pemilik.',
  ],
  noteTag: 'Draft pengantar awal — siap diisi cerita resmi pemilik',
  facts: [
    { label: 'Tagline', value: BRAND.tagline },
    { label: 'Kawasan', value: BRAND.location.area },
    { label: 'Jam Operasional', value: 'Ikuti info terbaru di Google Maps' },
    { label: 'Kanal Resmi', value: BRAND.links.instagramHandle },
  ],
  media: {
    id: 'about-space',
    src: null,
    alt: 'Slot foto suasana ruang dan meja bar Sudut Kami',
    isPlaceholder: true,
    slotCode: 'FRAME 01 · CERITA',
    slotTitle: 'Suasana & Bar Seduh',
    slotHint: 'Detail bar, proses penyajian, atau sudut ruang duduk Sudut Kami.',
    recommendedFile: 'public/images/sudut-kami/about-space.webp',
    recommendedRatio: '4:5',
    objectPosition: 'center center',
  } satisfies MediaAsset,
};

export const GALLERY_CONTENT = {
  eyebrow: '03 / Suasana & Galeri',
  heading: 'Melihat lebih dekat sudutnya.',
  description:
    'Enam slot galeri editorial siap menampung dokumentasi asli minuman, makanan, dan ruang Sudut Kami. Klik tiap frame untuk melihat detail tampilan penuh.',
  items: [
    {
      id: 'atmosphere-01',
      src: null,
      alt: 'Slot galeri 1 — Tampilan ruang utama Sudut Kami',
      isPlaceholder: true,
      slotCode: 'GALERI 01',
      slotTitle: 'Ruang Utama Kedai',
      slotHint: 'Sudut duduk dan pencahayaan asli area utama Sudut Kami.',
      recommendedFile: 'public/images/sudut-kami/atmosphere-01.webp',
      recommendedRatio: '16:10',
      caption: 'Ruang utama — siap diisi foto interior asli',
      layout: 'wide',
    },
    {
      id: 'atmosphere-02',
      src: null,
      alt: 'Slot galeri 2 — Detail sajian kopi Sudut Kami',
      isPlaceholder: true,
      slotCode: 'GALERI 02',
      slotTitle: 'Sajian Kopi',
      slotHint: 'Close-up gelas kopi atau proses penyajian di bar.',
      recommendedFile: 'public/images/sudut-kami/atmosphere-02.webp',
      recommendedRatio: '3:4',
      caption: 'Detail minuman — siap diisi foto asli',
      layout: 'tall',
    },
    {
      id: 'atmosphere-03',
      src: null,
      alt: 'Slot galeri 3 — Hidangan maem di atas meja',
      isPlaceholder: true,
      slotCode: 'GALERI 03',
      slotTitle: 'Hidangan di Meja',
      slotHint: 'Foto makanan atau camilan pendamping yang benar-benar tersedia.',
      recommendedFile: 'public/images/sudut-kami/atmosphere-03.webp',
      recommendedRatio: '1:1',
      caption: 'Teman ngopi — siap diisi foto hidangan asli',
      layout: 'square',
    },
    {
      id: 'atmosphere-04',
      src: null,
      alt: 'Slot galeri 4 — Detail sudut duduk dan interior',
      isPlaceholder: true,
      slotCode: 'GALERI 04',
      slotTitle: 'Detail Sudut Duduk',
      slotHint: 'Tekstur meja, kursi, atau sudut tenang favorit pengunjung.',
      recommendedFile: 'public/images/sudut-kami/atmosphere-04.webp',
      recommendedRatio: '1:1',
      caption: 'Detail ruang — siap diisi foto interior asli',
      layout: 'square',
    },
    {
      id: 'atmosphere-05',
      src: null,
      alt: 'Slot galeri 5 — Suasana sore menuju malam di Sudut Kami',
      isPlaceholder: true,
      slotCode: 'GALERI 05',
      slotTitle: 'Suasana Sore & Malam',
      slotHint: 'Ambience kedai saat sore hingga malam hari.',
      recommendedFile: 'public/images/sudut-kami/atmosphere-05.webp',
      recommendedRatio: '16:10',
      caption: 'Ambience harian — siap diisi foto suasana asli',
      layout: 'wide',
    },
    {
      id: 'atmosphere-06',
      src: null,
      alt: 'Slot galeri 6 — Momen kumpul di Sudut Kami',
      isPlaceholder: true,
      slotCode: 'GALERI 06',
      slotTitle: 'Momen Berkumpul',
      slotHint: 'Aktivitas kedai atau momen pengunjung yang diizinkan tayang.',
      recommendedFile: 'public/images/sudut-kami/atmosphere-06.webp',
      recommendedRatio: '4:5',
      caption: 'Cerita di sudut — siap diisi dokumentasi asli',
      layout: 'tall',
    },
  ] satisfies GalleryItem[],
};

export const LOCATION_CONTENT = {
  eyebrow: '04 / Lokasi',
  heading: 'Mampir langsung ke Sudut Kami.',
  description:
    'Gunakan tautan Google Maps resmi di bawah untuk membuka titik lokasi tepat, kondisi rute terbaru, dan informasi jam operasional terkini.',
  primaryCta: 'Buka di Google Maps',
  copyCta: 'Salin Tautan Maps',
  copiedFeedback: 'Tautan Google Maps disalin',
};

export const INSTAGRAM_CONTENT = {
  eyebrow: 'Instagram Resmi',
  heading: 'Ikuti kabar terbaru di @sudutkamii',
  description:
    'Foto minuman, pilihan hidangan harian, dan informasi terbaru Sudut Kami dibagikan langsung melalui akun Instagram resmi.',
  ctaLabel: 'Buka @sudutkamii',
};

export const FOOTER_CONTENT = {
  summary:
    'Ruang lokal di Bringin, Ngaliyan, Semarang untuk ngopi dan maem bersama.',
};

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
    src: '/images/sudut-kami/fjdvrdytr.jpg',
    alt: 'Papan nama Sudut Kami Ngopi ro Maem di dinding hitam dengan aksen kuning dan tanaman hijau',
    isPlaceholder: false,
    slotCode: 'FRAME 00 · HERO',
    slotTitle: 'Sudut Kami — Ngopi ro Maem',
    slotHint: 'Tampak depan papan nama Sudut Kami.',
    recommendedFile: 'public/images/sudut-kami/fjdvrdytr.jpg',
    recommendedRatio: '5:4',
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
    src: '/images/sudut-kami/203523484_795176361361861_3309959657563299375_n.jpg',
    alt: 'Proses sangrai (roasting) biji kopi langsung di mesin roaster Sudut Kami',
    isPlaceholder: false,
    slotCode: 'FRAME 01 · CERITA',
    slotTitle: 'Sangrai Kopi di Sudut Kami',
    slotHint: 'Aktivitas roasting kopi di ruang produksi Sudut Kami.',
    recommendedFile:
      'public/images/sudut-kami/203523484_795176361361861_3309959657563299375_n.jpg',
    recommendedRatio: '1:1',
    objectPosition: 'center 25%',
  } satisfies MediaAsset,
};

export const GALLERY_CONTENT = {
  eyebrow: '03 / Suasana & Galeri',
  heading: 'Melihat lebih dekat sudutnya.',
  description:
    'Potret langsung suasana ruang, meja bar, proses sangrai, serta sajian makanan di Sudut Kami. Klik tiap foto untuk melihat tampilan penuh.',
  items: [
    {
      id: 'atmosphere-01',
      src: '/images/sudut-kami/24.jpeg',
      alt: 'Rak buku bacaan, permainan, jam dinding, dan area duduk lesehan di Sudut Kami',
      isPlaceholder: false,
      slotCode: 'GALERI 01',
      slotTitle: 'Sudut Baca & Permainan',
      slotHint: 'Rak buku, permainan, dan area lesehan.',
      recommendedFile: 'public/images/sudut-kami/24.jpeg',
      recommendedRatio: '16:9',
      objectPosition: 'center center',
      caption: 'Rak buku, permainan, dan area duduk lesehan',
      layout: 'wide',
    },
    {
      id: 'atmosphere-02',
      src: '/images/sudut-kami/VB.jpg',
      alt: 'Area duduk semi-outdoor Sudut Kami dengan pohon di tengah ruangan dan lampu gantung hangat saat senja',
      isPlaceholder: false,
      slotCode: 'GALERI 02',
      slotTitle: 'Ruang Utama Semi-Outdoor',
      slotHint: 'Suasana ruang duduk menjelang malam.',
      recommendedFile: 'public/images/sudut-kami/VB.jpg',
      recommendedRatio: '3:4',
      objectPosition: 'center 62%',
      caption: 'Area duduk semi-outdoor dengan lampu hangat menjelang malam',
      layout: 'tall',
    },
    {
      id: 'atmosphere-03',
      src: '/images/sudut-kami/WhatsApp Image 2023-06-06 at 03.15.47.jpg',
      alt: 'Sajian nasi goreng dengan telur mata sapi, bakso, dan lalapan di atas piring rotan beralas daun pisang',
      isPlaceholder: false,
      slotCode: 'GALERI 03',
      slotTitle: 'Hidangan Maem',
      slotHint: 'Sajian nasi goreng khas Sudut Kami.',
      recommendedFile:
        'public/images/sudut-kami/WhatsApp Image 2023-06-06 at 03.15.47.jpg',
      recommendedRatio: '4:5',
      objectPosition: 'center 52%',
      caption: 'Hidangan nasi goreng dengan telur ceplok & bakso',
      layout: 'square',
    },
    {
      id: 'atmosphere-04',
      src: '/images/sudut-kami/12131.jpg',
      alt: 'Biji kopi yang baru selesai disangrai di cooling tray mesin roaster Sudut Kami',
      isPlaceholder: false,
      slotCode: 'GALERI 04',
      slotTitle: 'Roasting Biji Kopi',
      slotHint: 'Biji kopi di cooling tray mesin roaster.',
      recommendedFile: 'public/images/sudut-kami/12131.jpg',
      recommendedRatio: '1:1',
      objectPosition: 'center center',
      caption: 'Biji kopi hasil sangrai di cooling tray roaster',
      layout: 'square',
    },
    {
      id: 'atmosphere-05',
      src: '/images/sudut-kami/IMG_20240208_181652_227.jpg',
      alt: 'Suasana malam di Sudut Kami saat pengunjung duduk santai, berbincang, dan membuka laptop',
      isPlaceholder: false,
      slotCode: 'GALERI 05',
      slotTitle: 'Malam di Sudut Kami',
      slotHint: 'Suasana pengunjung berkumpul pada malam hari.',
      recommendedFile:
        'public/images/sudut-kami/IMG_20240208_181652_227.jpg',
      recommendedRatio: '3:4',
      objectPosition: 'center 55%',
      caption: 'Suasana malam saat pengunjung berkumpul dan bekerja santai',
      layout: 'square',
    },
    {
      id: 'atmosphere-06',
      src: '/images/sudut-kami/WhatsApp Image 2026-07-31 at 23.22.05.jpeg',
      alt: 'Deretan toples biji kopi single origin di bar seduh manual Sudut Kami',
      isPlaceholder: false,
      slotCode: 'GALERI 06',
      slotTitle: 'Bar Seduh Manual',
      slotHint: 'Koleksi biji kopi di bar seduh manual.',
      recommendedFile:
        'public/images/sudut-kami/WhatsApp Image 2026-07-31 at 23.22.05.jpeg',
      recommendedRatio: '9:16',
      objectPosition: 'center 60%',
      caption: 'Bar seduh manual dengan beragam pilihan biji kopi',
      layout: 'square',
    },
    {
      id: 'atmosphere-07',
      src: '/images/sudut-kami/23.jpeg',
      alt: 'Mesin espresso dan meja bar beton industrial di Sudut Kami',
      isPlaceholder: false,
      slotCode: 'GALERI 07',
      slotTitle: 'Mesin Espresso & Bar',
      slotHint: 'Sudut meja bar espresso.',
      recommendedFile: 'public/images/sudut-kami/23.jpeg',
      recommendedRatio: '9:16',
      objectPosition: 'center 52%',
      caption: 'Meja bar espresso dengan pencahayaan industrial',
      layout: 'square',
    },
    {
      id: 'atmosphere-08',
      src: '/images/sudut-kami/WhatsApp Image 2023-06-06 at 03.15.49.jpg',
      alt: 'Papan kayu bertuliskan Sudut Kami Ngopi Ro Maem di pagar kedai',
      isPlaceholder: false,
      slotCode: 'GALERI 08',
      slotTitle: 'Penanda Sudut Kami',
      slotHint: 'Papan kayu Sudut Kami — Ngopi Ro Maem.',
      recommendedFile:
        'public/images/sudut-kami/WhatsApp Image 2023-06-06 at 03.15.49.jpg',
      recommendedRatio: '3:4',
      objectPosition: 'center 46%',
      caption: 'Papan kayu penanda Sudut Kami — Ngopi Ro Maem',
      layout: 'square',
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

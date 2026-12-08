import type { MediaAsset } from './site-content';

export type MenuCategoryId = 'kopi' | 'non-kopi' | 'makanan' | 'camilan';

export interface MenuCategorySlot {
  id: MenuCategoryId;
  label: string;
  shortNote: string;
  statusLabel: string;
  media: MediaAsset;
}

export interface VerifiedMenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description?: string;
  /** Hanya isi bila harga resmi sudah dikonfirmasi pemilik */
  priceLabel?: string;
  media: MediaAsset;
}

export const MENU_SECTION_CONTENT = {
  eyebrow: '01 / Menu & Pilihan',
  heading: 'Ngopi ro Maem.',
  /** TODO: konfirmasi pemilik untuk deskripsi menu resmi */
  description:
    'Struktur pilihan minuman dan makanan sudah disiapkan. Nama menu dan harga baru akan ditampilkan setelah daftar resmi dikonfirmasi pemilik.',
  instagramCtaLabel: 'Lihat pilihan di Instagram',
  pendingNotice:
    'Daftar menu resmi & harga sedang menunggu konfirmasi pemilik.',
};

/**
 * Empat kategori struktur UI yang siap diisi pemilik.
 * Belum menampilkan nama item atau harga buatan sampai dikonfirmasi resmi.
 */
export const MENU_CATEGORIES: MenuCategorySlot[] = [
  {
    id: 'kopi',
    label: 'Kopi',
    shortNote: 'Pilihan sajian kopi dari bar Sudut Kami.',
    statusLabel: 'Daftar resmi menyusul',
    media: {
      id: 'menu-kopi',
      src: null,
      alt: 'Slot foto kategori Kopi Sudut Kami',
      isPlaceholder: true,
      slotCode: 'MENU 01 · KOPI',
      slotTitle: 'Pilihan Kopi',
      slotHint: 'Foto sajian kopi asli Sudut Kami.',
      recommendedFile: 'public/images/sudut-kami/menu-kopi.webp',
      recommendedRatio: '4:5',
    },
  },
  {
    id: 'non-kopi',
    label: 'Non-Kopi',
    shortNote: 'Alternatif minuman segar dan hangat tanpa kopi.',
    statusLabel: 'Daftar resmi menyusul',
    media: {
      id: 'menu-non-kopi',
      src: null,
      alt: 'Slot foto kategori Non-Kopi Sudut Kami',
      isPlaceholder: true,
      slotCode: 'MENU 02 · NON-KOPI',
      slotTitle: 'Pilihan Non-Kopi',
      slotHint: 'Foto minuman non-kopi asli Sudut Kami.',
      recommendedFile: 'public/images/sudut-kami/menu-non-kopi.webp',
      recommendedRatio: '4:5',
    },
  },
  {
    id: 'makanan',
    label: 'Makanan',
    shortNote: 'Menu makan untuk menemani waktu di Sudut Kami.',
    statusLabel: 'Daftar resmi menyusul',
    media: {
      id: 'menu-makanan',
      src: null,
      alt: 'Slot foto kategori Makanan Sudut Kami',
      isPlaceholder: true,
      slotCode: 'MENU 03 · MAEM',
      slotTitle: 'Hidangan Utama',
      slotHint: 'Foto makanan yang benar-benar tersedia di kedai.',
      recommendedFile: 'public/images/sudut-kami/menu-makanan.webp',
      recommendedRatio: '4:5',
    },
  },
  {
    id: 'camilan',
    label: 'Camilan',
    shortNote: 'Teman duduk santai untuk dibagi atau dinikmati sendiri.',
    statusLabel: 'Daftar resmi menyusul',
    media: {
      id: 'menu-camilan',
      src: null,
      alt: 'Slot foto kategori Camilan Sudut Kami',
      isPlaceholder: true,
      slotCode: 'MENU 04 · CAMILAN',
      slotTitle: 'Camilan Pendamping',
      slotHint: 'Foto camilan asli Sudut Kami.',
      recommendedFile: 'public/images/sudut-kami/menu-camilan.webp',
      recommendedRatio: '4:5',
    },
  },
];

/**
 * TODO: konfirmasi pemilik.
 * Tambahkan item menu terverifikasi ke array ini untuk langsung menampilkan
 * kartu menu lengkap (nama, deskripsi, harga opsional, dan foto asli) tanpa
 * mengubah kode komponen UI.
 */
export const VERIFIED_MENU_ITEMS: VerifiedMenuItem[] = [];

export type ScreenId =
  | 's01'
  | 's02'
  | 's03'
  | 's04'
  | 's06'
  | 's07'
  | 's09'
  | 's10'
  | 's11'
  | 's12a'
  | 's12b'
  | 's14'
  | 's15'
  | 's14b'
  | 's16'
  | 's18'
  | 's19'
  | 's20'
  | 's20b'
  | 's21'
  | 's22'
  | 's23'
  | 's24'
  | 's25';

export type OverlayId = 'o01' | 'o02';
export type TransitionKind = 'push-left' | 'push-right' | 'dissolve' | 'slide-up';

export interface Hotspot {
  id: string;
  label: string;
  /** Coordinates in native 390x844 frame space */
  x: number;
  y: number;
  w: number;
  h: number;
  target?: ScreenId;
  overlay?: OverlayId;
  transition?: TransitionKind;
  rounded?: boolean;
}

export interface ScreenDef {
  id: ScreenId;
  code: string;
  title: string;
  flowGroup: 'Onboarding' | 'Beranda & Cari' | 'Memasak & Ulasan' | 'Penulis & Koleksi' | 'Profil';
  image: string;
  /** Which tab is active on Fixed Floating Bottom Nav, if this screen uses bottom nav */
  bottomNavTab?: 'beranda' | 'tulis' | 'statistik' | 'koleksi' | 'profil';
  /** Extra below-the-fold cards for real vertical scroll demo */
  extraScrollCards?: { src: string; target: ScreenId; label: string }[];
  /** True for Beranda so we overlay the live swipeable 3-card horizontal carousel */
  hasLivePopulerCarousel?: boolean;
  hotspots: Hotspot[];
}

export const SCREENS: Record<ScreenId, ScreenDef> = {
  s01: {
    id: 's01',
    code: 'S-01',
    title: 'Splash / Cover Awal',
    flowGroup: 'Onboarding',
    image: '/images/emulator/s01-splash.png',
    hotspots: [
      { id: 's01-cta', label: 'Mulai Memasak →', x: 20, y: 724, w: 350, h: 62, target: 's02', transition: 'push-left', rounded: true },
    ],
  },

  s02: {
    id: 's02',
    code: 'S-02',
    title: 'Welcome & Masuk',
    flowGroup: 'Onboarding',
    image: '/images/emulator/s02-welcome.png',
    hotspots: [
      { id: 's02-masuk', label: 'Masuk', x: 22, y: 594, w: 346, h: 54, target: 's04', transition: 'push-left', rounded: true },
      { id: 's02-google', label: 'Masuk dengan Google', x: 22, y: 696, w: 168, h: 48, target: 's04', transition: 'push-left', rounded: true },
      { id: 's02-fb', label: 'Masuk dengan Facebook', x: 200, y: 696, w: 168, h: 48, target: 's04', transition: 'push-left', rounded: true },
      { id: 's02-daftar', label: 'Daftar sekarang', x: 80, y: 756, w: 230, h: 36, target: 's03', transition: 'push-left', rounded: true },
    ],
  },

  s03: {
    id: 's03',
    code: 'S-03',
    title: 'Daftar Akun',
    flowGroup: 'Onboarding',
    image: '/images/emulator/s03-daftar.png',
    hotspots: [
      { id: 's03-back', label: 'Kembali ke Masuk', x: 18, y: 54, w: 46, h: 46, target: 's02', transition: 'push-right', rounded: true },
      { id: 's03-cta', label: 'Daftar Sekarang', x: 22, y: 576, w: 346, h: 54, target: 's04', transition: 'push-left', rounded: true },
      { id: 's03-login', label: 'Masuk di sini', x: 90, y: 636, w: 210, h: 36, target: 's02', transition: 'push-right', rounded: true },
    ],
  },

  s04: {
    id: 's04',
    code: 'S-04',
    title: 'Verifikasi OTP',
    flowGroup: 'Onboarding',
    image: '/images/emulator/s04-otp.png',
    hotspots: [
      { id: 's04-back', label: 'Kembali', x: 18, y: 54, w: 46, h: 46, target: 's02', transition: 'push-right', rounded: true },
      { id: 's04-cta', label: 'Lanjutkan ke Beranda', x: 24, y: 494, w: 342, h: 54, target: 's06', transition: 'dissolve', rounded: true },
    ],
  },

  s06: {
    id: 's06',
    code: 'S-06',
    title: "Beranda Masak'O",
    flowGroup: 'Beranda & Cari',
    image: '/images/emulator/s06-beranda.png',
    bottomNavTab: 'beranda',
    hasLivePopulerCarousel: true,
    extraScrollCards: [
      { src: '/images/emulator/s06-card-nasitim.png', target: 's11', label: 'Nasi Tim Ayam' },
      { src: '/images/emulator/s06-card-bubur.png', target: 's11', label: 'Bubur Telur Jahe' },
    ],
    hotspots: [
      { id: 's06-avatar', label: 'Profil Bangkitscl', x: 320, y: 54, w: 50, h: 50, target: 's21', transition: 'dissolve', rounded: true },
      { id: 's06-search', label: 'Cari resep atau bahan...', x: 20, y: 118, w: 300, h: 48, target: 's07', transition: 'dissolve', rounded: true },
      { id: 's06-filter', label: 'Filter Budget & Alat', x: 324, y: 120, w: 44, h: 44, target: 's09', transition: 'slide-up', rounded: true },
      { id: 's06-see-pop', label: 'Lihat semua Populer', x: 292, y: 226, w: 82, h: 32, target: 's10', transition: 'push-left', rounded: true },
      { id: 's06-see-new', label: 'Lihat semua Terbaru', x: 292, y: 504, w: 82, h: 32, target: 's10', transition: 'push-left', rounded: true },
      { id: 's06-card-kangkung', label: 'Tumis Kangkung Bawang', x: 20, y: 546, w: 350, h: 106, target: 's11', transition: 'push-left' },
      { id: 's06-card-telur', label: 'Telur Dadar Kecap', x: 20, y: 664, w: 350, h: 106, target: 's11', transition: 'push-left' },
    ],
  },

  s07: {
    id: 's07',
    code: 'S-07',
    title: 'Cari Resep (Ketik Bahan)',
    flowGroup: 'Beranda & Cari',
    image: '/images/emulator/s07-cari.png',
    hotspots: [
      { id: 's07-back', label: 'Kembali ke Beranda', x: 16, y: 54, w: 48, h: 48, target: 's06', transition: 'dissolve', rounded: true },
      { id: 's07-filter', label: 'Buka Filter Lanjutan', x: 328, y: 54, w: 46, h: 46, target: 's09', transition: 'slide-up', rounded: true },
      { id: 's07-cta', label: 'Cari Sekarang →', x: 20, y: 394, w: 350, h: 56, target: 's10', transition: 'push-left', rounded: true },
      { id: 's07-kb-cari', label: 'Keyboard Cari ↵', x: 280, y: 762, w: 96, h: 52, target: 's10', transition: 'push-left', rounded: true },
    ],
  },

  s09: {
    id: 's09',
    code: 'S-09',
    title: 'Filter Lanjutan (Budget & Alat)',
    flowGroup: 'Beranda & Cari',
    image: '/images/emulator/s09-filter.png',
    hotspots: [
      { id: 's09-backdrop', label: 'Tutup Filter', x: 0, y: 0, w: 390, h: 252, target: 's06', transition: 'dissolve' },
      { id: 's09-reset', label: 'Reset Filter', x: 312, y: 294, w: 62, h: 36, target: 's06', transition: 'dissolve', rounded: true },
      { id: 's09-apply', label: 'Selesai (5 resep)', x: 20, y: 752, w: 350, h: 56, target: 's10', transition: 'push-left', rounded: true },
    ],
  },

  s10: {
    id: 's10',
    code: 'S-10',
    title: 'Hasil Pencarian (5 Resep)',
    flowGroup: 'Beranda & Cari',
    image: '/images/emulator/s10-hasil.png',
    hotspots: [
      { id: 's10-back', label: 'Kembali ke Beranda', x: 16, y: 54, w: 46, h: 46, target: 's06', transition: 'push-right', rounded: true },
      { id: 's10-search', label: 'Ubah Kata Kunci', x: 68, y: 54, w: 252, h: 46, target: 's07', transition: 'dissolve', rounded: true },
      { id: 's10-filter', label: 'Ubah Filter', x: 326, y: 52, w: 48, h: 48, target: 's09', transition: 'slide-up', rounded: true },
      { id: 's10-cards', label: 'Buka Detail Resep', x: 18, y: 192, w: 354, h: 638, target: 's11', transition: 'push-left' },
    ],
  },

  s11: {
    id: 's11',
    code: 'S-11',
    title: 'Detail Resep & Kalkulator Porsi',
    flowGroup: 'Memasak & Ulasan',
    image: '/images/emulator/s11-detail.png',
    hotspots: [
      { id: 's11-back', label: 'Kembali ke Beranda', x: 16, y: 52, w: 48, h: 48, target: 's06', transition: 'push-right', rounded: true },
      { id: 's11-save', label: 'Simpan ke Koleksi', x: 278, y: 52, w: 48, h: 48, overlay: 'o02', rounded: true },
      { id: 's11-reviews', label: 'Lihat ulasan →', x: 256, y: 690, w: 120, h: 40, target: 's14', transition: 'push-left', rounded: true },
      { id: 's11-cook', label: 'Mulai Masak', x: 20, y: 774, w: 350, h: 56, target: 's12b', transition: 'push-left', rounded: true },
    ],
  },

  s12a: {
    id: 's12a',
    code: 'S-12a',
    title: 'Mode Memasak (Teks Normal)',
    flowGroup: 'Memasak & Ulasan',
    image: '/images/emulator/s12a-masak-normal.png',
    hotspots: [
      { id: 's12a-close', label: 'Keluar Mode Masak', x: 16, y: 54, w: 46, h: 46, target: 's11', transition: 'push-right', rounded: true },
      { id: 's12a-besar', label: 'Ubah ke Teks Besar', x: 314, y: 56, w: 60, h: 42, target: 's12b', transition: 'dissolve', rounded: true },
      { id: 's12a-prev', label: '← Kembali', x: 18, y: 762, w: 170, h: 58, target: 's11', transition: 'push-right', rounded: true },
      { id: 's12a-next', label: 'Lanjut Langkah →', x: 202, y: 762, w: 170, h: 58, target: 's15', transition: 'push-left', rounded: true },
    ],
  },

  s12b: {
    id: 's12b',
    code: 'S-12b',
    title: 'Mode Memasak (Teks Besar)',
    flowGroup: 'Memasak & Ulasan',
    image: '/images/emulator/s12b-masak-besar.png',
    hotspots: [
      { id: 's12b-close', label: 'Keluar Mode Masak', x: 16, y: 54, w: 46, h: 46, target: 's11', transition: 'push-right', rounded: true },
      { id: 's12b-normal', label: 'Ubah ke Teks Normal', x: 256, y: 56, w: 62, h: 42, target: 's12a', transition: 'dissolve', rounded: true },
      { id: 's12b-prev', label: '← Kembali', x: 18, y: 762, w: 170, h: 58, target: 's11', transition: 'push-right', rounded: true },
      { id: 's12b-next', label: 'Lanjut Langkah →', x: 202, y: 762, w: 170, h: 58, target: 's15', transition: 'push-left', rounded: true },
    ],
  },

  s14: {
    id: 's14',
    code: 'S-14',
    title: 'Ulasan & Komentar',
    flowGroup: 'Memasak & Ulasan',
    image: '/images/emulator/s14-ulasan.png',
    hotspots: [
      { id: 's14-back', label: 'Kembali ke Detail', x: 16, y: 54, w: 46, h: 46, target: 's11', transition: 'push-right', rounded: true },
      { id: 's14-cta', label: 'Beri ulasan & foto', x: 20, y: 774, w: 350, h: 56, target: 's15', transition: 'push-left', rounded: true },
    ],
  },

  s15: {
    id: 's15',
    code: 'S-15',
    title: 'Beri Ulasan',
    flowGroup: 'Memasak & Ulasan',
    image: '/images/emulator/s15-beri-ulasan.png',
    hotspots: [
      { id: 's15-back', label: 'Kembali ke Ulasan', x: 16, y: 54, w: 46, h: 46, target: 's14', transition: 'push-right', rounded: true },
      { id: 's15-submit', label: 'Kirim ulasan', x: 20, y: 774, w: 350, h: 56, target: 's14b', transition: 'dissolve', rounded: true },
    ],
  },

  s14b: {
    id: 's14b',
    code: 'S-14b',
    title: 'Ulasan Terkirim',
    flowGroup: 'Memasak & Ulasan',
    image: '/images/emulator/s14b-ulasan-terkirim.png',
    hotspots: [
      { id: 's14b-back', label: 'Kembali ke Beranda', x: 16, y: 54, w: 48, h: 48, target: 's06', transition: 'push-right', rounded: true },
    ],
  },

  s16: {
    id: 's16',
    code: 'S-16',
    title: 'Tulis Resep (Bahan & Biaya)',
    flowGroup: 'Penulis & Koleksi',
    image: '/images/emulator/s16-tulis.png',
    hotspots: [
      { id: 's16-back', label: 'Kembali ke Beranda', x: 16, y: 54, w: 46, h: 46, target: 's06', transition: 'push-right', rounded: true },
      { id: 's16-publish', label: 'Terbitkan Langsung', x: 290, y: 56, w: 84, h: 40, overlay: 'o01', rounded: true },
      { id: 's16-dikte', label: 'Lanjut Dikte Suara →', x: 20, y: 774, w: 350, h: 56, target: 's18', transition: 'push-left', rounded: true },
    ],
  },

  s18: {
    id: 's18',
    code: 'S-18',
    title: 'Mode Dikte Suara (Penulis)',
    flowGroup: 'Penulis & Koleksi',
    image: '/images/emulator/s18-dikte.png',
    hotspots: [
      { id: 's18-back', label: 'Kembali ke Form Bahan', x: 16, y: 54, w: 46, h: 46, target: 's16', transition: 'push-right', rounded: true },
      { id: 's18-publish', label: 'Terbitkan Resep', x: 20, y: 774, w: 350, h: 56, overlay: 'o01', rounded: true },
    ],
  },

  s19: {
    id: 's19',
    code: 'S-19',
    title: 'Statistik Penulis',
    flowGroup: 'Penulis & Koleksi',
    image: '/images/emulator/s19-statistik.png',
    bottomNavTab: 'statistik',
    hotspots: [
      { id: 's19-recook', label: 'Lihat semua ulasan recook', x: 274, y: 534, w: 94, h: 32, target: 's14', transition: 'push-left', rounded: true },
    ],
  },

  s20: {
    id: 's20',
    code: 'S-20',
    title: 'Koleksi Saya (Tersimpan)',
    flowGroup: 'Penulis & Koleksi',
    image: '/images/emulator/s20-koleksi.png',
    bottomNavTab: 'koleksi',
    hotspots: [
      { id: 's20-tab-my', label: 'Tab Resep saya (3)', x: 196, y: 122, w: 174, h: 44, target: 's20b', transition: 'dissolve', rounded: true },
      { id: 's20-cards', label: 'Buka Detail Resep Tersimpan', x: 20, y: 180, w: 350, h: 556, target: 's11', transition: 'push-left' },
    ],
  },

  s20b: {
    id: 's20b',
    code: 'S-20b',
    title: 'Koleksi Saya (Resep Saya)',
    flowGroup: 'Penulis & Koleksi',
    image: '/images/emulator/s20b-resep-saya.png',
    bottomNavTab: 'koleksi',
    hotspots: [
      { id: 's20b-tab-saved', label: 'Tab Tersimpan (8)', x: 20, y: 122, w: 174, h: 44, target: 's20', transition: 'dissolve', rounded: true },
      { id: 's20b-edit1', label: 'Edit Resep', x: 32, y: 282, w: 158, h: 40, target: 's16', transition: 'push-left', rounded: true },
      { id: 's20b-view1', label: 'Lihat Resep →', x: 198, y: 282, w: 158, h: 40, target: 's11', transition: 'push-left', rounded: true },
      { id: 's20b-edit2', label: 'Edit Resep', x: 32, y: 454, w: 158, h: 40, target: 's16', transition: 'push-left', rounded: true },
      { id: 's20b-view2', label: 'Lihat Resep →', x: 198, y: 454, w: 158, h: 40, target: 's11', transition: 'push-left', rounded: true },
      { id: 's20b-add', label: '+ Tulis Resep Hemat Baru', x: 20, y: 694, w: 350, h: 52, target: 's16', transition: 'push-left', rounded: true },
    ],
  },

  s21: {
    id: 's21',
    code: 'S-21',
    title: 'Profil Terpadu',
    flowGroup: 'Profil',
    image: '/images/emulator/s21-profil.png',
    bottomNavTab: 'profil',
    hotspots: [
      { id: 's21-edit', label: 'Edit Profil', x: 274, y: 54, w: 46, h: 46, target: 's24', transition: 'push-left', rounded: true },
      { id: 's21-notif', label: 'Notifikasi', x: 326, y: 54, w: 46, h: 46, target: 's23', transition: 'push-left', rounded: true },
      { id: 's21-stats', label: 'Lencana & Statistik', x: 20, y: 266, w: 170, h: 52, target: 's19', transition: 'dissolve', rounded: true },
      { id: 's21-my', label: 'Resep Saya', x: 200, y: 266, w: 170, h: 52, target: 's20b', transition: 'dissolve', rounded: true },
      { id: 's21-riwayat', label: 'Riwayat Memasak', x: 20, y: 490, w: 350, h: 74, target: 's22', transition: 'push-left' },
      { id: 's21-settings', label: 'Pengaturan Aplikasi', x: 20, y: 576, w: 350, h: 74, target: 's25', transition: 'push-left' },
      { id: 's21-logout', label: 'Keluar Akun (ke Login)', x: 20, y: 662, w: 350, h: 74, target: 's02', transition: 'dissolve' },
    ],
  },

  s22: {
    id: 's22',
    code: 'S-22',
    title: 'Riwayat Memasak',
    flowGroup: 'Profil',
    image: '/images/emulator/s22-riwayat.png',
    hotspots: [
      { id: 's22-back', label: 'Kembali ke Profil', x: 16, y: 54, w: 46, h: 46, target: 's21', transition: 'push-right', rounded: true },
      { id: 's22-recook', label: 'Masak Lagi →', x: 20, y: 268, w: 350, h: 460, target: 's11', transition: 'push-left' },
    ],
  },

  s23: {
    id: 's23',
    code: 'S-23',
    title: 'Notifikasi',
    flowGroup: 'Profil',
    image: '/images/emulator/s23-notifikasi.png',
    hotspots: [
      { id: 's23-back', label: 'Kembali ke Profil', x: 16, y: 54, w: 46, h: 46, target: 's21', transition: 'push-right', rounded: true },
      { id: 's23-n1', label: 'Buka Ulasan Baru', x: 20, y: 152, w: 350, h: 98, target: 's14', transition: 'push-left' },
      { id: 's23-n2', label: 'Buka Statistik Penulis', x: 20, y: 264, w: 350, h: 98, target: 's19', transition: 'push-left' },
      { id: 's23-n3', label: 'Buka Resep Saya', x: 20, y: 376, w: 350, h: 98, target: 's20b', transition: 'push-left' },
    ],
  },

  s24: {
    id: 's24',
    code: 'S-24',
    title: 'Edit Profil & Avatar',
    flowGroup: 'Profil',
    image: '/images/emulator/s24-edit-profil.png',
    hotspots: [
      { id: 's24-back', label: 'Kembali ke Profil', x: 16, y: 54, w: 46, h: 46, target: 's21', transition: 'push-right', rounded: true },
      { id: 's24-save', label: 'Simpan Perubahan', x: 20, y: 774, w: 350, h: 56, target: 's21', transition: 'push-right', rounded: true },
    ],
  },

  s25: {
    id: 's25',
    code: 'S-25',
    title: 'Pengaturan Aplikasi',
    flowGroup: 'Profil',
    image: '/images/emulator/s25-pengaturan.png',
    hotspots: [
      { id: 's25-back', label: 'Kembali ke Profil', x: 16, y: 54, w: 46, h: 46, target: 's21', transition: 'push-right', rounded: true },
    ],
  },
};

export const QUICK_JUMP_FLOWS: { label: string; screen: ScreenId; desc: string }[] = [
  { label: 'Splash & Login', screen: 's01', desc: 'S-01 → S-02/S-03 → OTP' },
  { label: 'Beranda & Carousel', screen: 's06', desc: 'Scroll + Cari + Filter' },
  { label: 'Detail & Mode Masak', screen: 's11', desc: 'Kalkulator + Teks Besar' },
  { label: 'Tulis & Dikte Suara', screen: 's16', desc: 'Modal O-01 → Resep Saya' },
  { label: 'Koleksi & Statistik', screen: 's20', desc: '2 Tab + Analitik Penulis' },
  { label: 'Profil Terpadu', screen: 's21', desc: '4 Sub-Menu + Keluar' },
];

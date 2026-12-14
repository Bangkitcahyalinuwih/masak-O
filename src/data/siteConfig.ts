/**
 * ============================================================================
 * KONFIGURASI UTAMA PORTOFOLIO MASAK'O (Edit file ini untuk update link & foto)
 * ============================================================================
 * 1. Link Figma/FigJam: tempel URL board Figma kamu (otomatis dikonversi ke URL embed).
 * 2. Foto & Sosmed Kreator: taruh fotomu di `public/images/creator-photo.jpg`
 *    lalu ubah `photo` di bawah ini.
 * 3. Data Usability Tester: ganti foto/nama/kutipan responden kapan saja di sini.
 */

export function toFigmaEmbedUrl(rawUrl: string): string {
  try {
    const u = new URL(rawUrl);
    if (u.hostname === 'embed.figma.com') return rawUrl;
    if (u.hostname.includes('figma.com')) {
      const embedUrl = new URL(`https://embed.figma.com${u.pathname}`);
      const nodeId = u.searchParams.get('node-id');
      if (nodeId) embedUrl.searchParams.set('node-id', nodeId);
      embedUrl.searchParams.set('embed-host', 'share');
      return embedUrl.toString();
    }
    return rawUrl;
  } catch {
    return rawUrl;
  }
}

export const siteConfig = {
  brand: {
    name: "Masak'O",
    tagline: 'Mari memasak hemat!',
    subtitle: 'Aplikasi Resep Rumahan Hemat, Adaptif Porsi & Panduan Suara',
    timeline: '5 Minggu',
    role: 'UI/UX Designer & UX Researcher',
    tools: ['Figma', 'FigJam', 'FigCraft', 'Maze / UT'],
  },

  /**
   * 4 Link FigJam kamu — tukar URL-nya di sini jika urutan node-id berbeda!
   * Pastikan sharing setting file FigJam diset ke "Anyone with the link can view".
   */
  figmaEmbeds: {
    empathize: {
      title: 'Empathize Board — Riset, Survei & Affinity Map',
      url: 'https://www.figma.com/board/kiEi7BSYG0TrmwCoJU9thC/portofolio?node-id=35-619&p=f',
    },
    crazy8: {
      title: "Crazy 8's & Brainstorming",
      url: 'https://www.figma.com/board/kiEi7BSYG0TrmwCoJU9thC/portofolio?node-id=2001-384&p=f',
    },
    lowFidelity: {
      title: 'Low-Fidelity Sketches & Wireflow',
      url: 'https://www.figma.com/board/kiEi7BSYG0TrmwCoJU9thC/portofolio?node-id=2002-2661&p=f',
    },
    informationArchitecture: {
      title: 'Information Architecture (IA)',
      url: 'https://www.figma.com/board/kiEi7BSYG0TrmwCoJU9thC/portofolio?node-id=2002-1441&p=f',
    },
  },

  /**
   * Papan resolusi tinggi hasil desain di FigCraft (ditampilkan lewat Interactive Canvas Viewer)
   */
  figcraftBoards: {
    userFlow: {
      title: '(Main) User Flow — 3 Alur Logika Utama',
      src: '/images/boards/user-flow.png',
      subtitle: 'Login/Registrasi, Cari & Memasak Terpandu, serta Tulis & Publikasi Resep',
    },
    hifiFlow: {
      title: 'High-Fidelity Flow — Peta 24 Layar Mobile + Modal',
      src: '/images/boards/hifi-flow.png',
      subtitle: 'Seluruh percabangan layar aktual beserta koneksi antar fitur utama & Bottom Nav',
    },
    uiKit: {
      title: "B-01 · Logo & UI Kit Design System Masak'O",
      src: '/images/boards/ui-kit.png',
      subtitle: 'Identitas logo baru, palet Merah Berry + Hijau Herbal (100–900), Roboto Slab + Plus Jakarta Sans, & komponen inti',
    },
    beforeAfter: {
      title: 'B-02 · Before vs After — Penyederhanaan Navigasi',
      src: '/images/boards/before-after.png',
      subtitle: 'Menghapus duplikasi Side Drawer Avatar menjadi Profil Terpadu + Floating Bottom Nav 5 tab',
    },
  },

  /**
   * Data Kreator untuk 3D Lanyard & Section Creator Profile
   * Ganti `photo` ke '/images/creator-photo.jpg' setelah menaruh fotomu di public/images/
   */
  creator: {
    name: 'Bangkit Cahya Linuwih',
    handle: '@bangkitscl',
    nim: '254311027',
    role: 'UI/UX Designer & Frontend Enthusiast',
    institution: 'Studi Kasus Mata Kuliah UI/UX Design',
    bio: 'Merancang pengalaman digital yang dekat dengan masalah harian pengguna Indonesia—menggabungkan riset empatik, sistem desain yang rapi, dan prototipe interaktif siap uji.',
    photo: '/images/creator-photo.jpg',
    socials: {
      github: 'https://github.com/Bangkitcahyalinuwih',
      linkedin: 'https://www.linkedin.com/in/bangkit-cahya-linuwih-651492339/',
      instagram: 'https://www.instagram.com/bangkitscl/',
      email: 'mailto:bangkitcahyalinuwih22@gmail.com',
    },
  },

  /**
   * Data Partisipan Usability Testing untuk Reflective Card di Section 5 (Test)
   * Ganti foto/nama jika ingin menampilkan dokumentasi tester asli
   */
  testerHighlight: {
    name: 'Setyo Aryo Wiguno',
    segment: 'Anak Kos · Mahasiswa Teknik',
    participantId: 'UT-01 · ITERASI FINAL',
    status: '5/5 Task Selesai',
    susScore: '88,0',
    photo: '/images/testing/ut-tester-portrait.jpg',
    sessionPhoto: '/images/testing/ut-session-action.jpg',
    quote:
      'Harga per porsi langsung kelihatan di beranda, kalkulator porsinya akurat, dan Mode Memasak teks besar bersuara benar-benar nolong banget pas tangan lagi berminyak pegang wajan. Setelah menu drawer dihapus, navigasinya jadi jauh lebih jelas.',
  },
};

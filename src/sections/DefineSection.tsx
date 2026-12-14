import { PixelCard } from '../components/PixelCard';

const HMW_ITEMS = [
  {
    code: 'HMW 01',
    question:
      'Bagaimana kita membantu pengguna menemukan resep yang langsung sesuai isi dapur, alat masak, dan anggaran maksimalnya dalam hitungan detik?',
    solution: 'Filter bahan tersedia + chip alat dapur + slider biaya per porsi',
  },
  {
    code: 'HMW 02',
    question:
      'Bagaimana kita membuat proses menakar porsi besar hingga mengeksekusi resep di depan kompor bebas repot meski tangan sedang basah atau berminyak?',
    solution: 'Kalkulator porsi instan (1–50+), bahan pengganti, & Mode Memasak suara + teks besar',
  },
  {
    code: 'HMW 03',
    question:
      'Bagaimana kita mendorong komunitas berbagi resep rumahan tanpa hambatan mengetik panjang sekaligus memberi apresiasi atas dampak resepnya?',
    solution: 'Mode Dikte Suara otomatis + Statistik Penulis & Lencana Koki Hemat',
  },
];

const PRIORITIES = [
  {
    tier: 'P0 · Kritis',
    badgeClass: 'bg-[#FCE8EC] text-[#911832]',
    feature: 'Beranda Hemat & Pencarian Berbasis Bahan + Filter Alat/Biaya',
    rationale: 'Menjawab langsung hambatan anggaran dan keterbatasan alat kos (76%–81% responden).',
  },
  {
    tier: 'P0 · Kritis',
    badgeClass: 'bg-[#FCE8EC] text-[#911832]',
    feature: 'Detail Resep dengan Kalkulator Porsi & Bahan Pengganti',
    rationale: 'Menghilangkan perhitungan manual porsi besar & kebuntuan saat satu bahan habis.',
  },
  {
    tier: 'P0 · Kritis',
    badgeClass: 'bg-[#FCE8EC] text-[#911832]',
    feature: 'Mode Memasak Teks Besar + Panduan Suara (Hands-Free)',
    rationale: 'Meningkatkan kenyamanan membaca dari jarak jauh tanpa menyentuh layar.',
  },
  {
    tier: 'P1 · Tinggi',
    badgeClass: 'bg-[#FFF4E6] text-[#B85400]',
    feature: 'Tulis Resep + Mode Dikte Suara & Statistik Penulis',
    rationale: 'Memangkas waktu publikasi resep sekaligus memotivasi kontributor lewat metrik nyata.',
  },
  {
    tier: 'P1 · Tinggi',
    badgeClass: 'bg-[#FFF4E6] text-[#B85400]',
    feature: 'Ulasan Foto + Tag Rasa Cepat & Koleksi 2 Tab',
    rationale: 'Membangun kepercayaan rasa sebelum memasak dan merapikan penyimpanan resep.',
  },
  {
    tier: 'P2 · Pendukung',
    badgeClass: 'bg-[#EBFBEE] text-[#237032]',
    feature: 'Profil Terpadu (Riwayat, Notifikasi, Edit Profil & Pengaturan)',
    rationale: 'Menggantikan duplikasi drawer avatar agar seluruh kontrol akun terpusat di 1 tab.',
  },
];

export function DefineSection() {
  return (
    <section
      id="define"
      className="border-t border-[#E9ECEF] bg-white bg-grid-light py-24 text-[#212529] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header — matched to 01 Empathize scale */}
        <div className="max-w-2xl">
          <p className="font-display text-xl font-extrabold tracking-tight text-[#D9385A] sm:text-2xl">
            02 — Define
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-[#212529] sm:text-5xl">
            Merumuskan Masalah &amp; Prioritas Fitur
          </h2>
        </div>

        {/* Problem Statement — React Bits Pixel Card (Dark surface + crisp white text) */}
        <div className="mt-10">
          <PixelCard
            gap={6}
            speed={36}
            colors={['#FFFFFF', '#E2E8F0', '#CBD5E1', '#F7C5D0']}
            className="p-7 sm:p-10"
          >
            <blockquote>
              <p className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold text-white/90">
                Problem Statement
              </p>
              <p className="mt-4 font-display text-xl font-bold leading-relaxed text-white sm:text-2xl">
                &ldquo;Anak kos, pekerja muda, dan ibu rumah tangga membutuhkan cara yang cepat dan
                transparan untuk menemukan resep sesuai anggaran, bahan tersedia, dan alat
                dapur—serta panduan memasak yang mudah diikuti tanpa menyentuh layar—karena aplikasi
                resep saat ini belum mempertimbangkan keterbatasan biaya, konversi porsi besar, dan
                kondisi dapur sehari-hari.&rdquo;
              </p>
            </blockquote>
          </PixelCard>
        </div>

        {/* 3 How Might We — React Bits Pixel Cards (3-column matching React Bits Pricing demo) */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-display text-2xl font-extrabold text-[#212529] sm:text-3xl">
              How Might We (HMW)
            </h3>
            <p className="hidden text-xs font-medium text-[#6C757D] md:block">
              Arahkan kursor ke kartu untuk melihat efek kilau piksel
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {HMW_ITEMS.map((item) => (
              <PixelCard
                key={item.code}
                gap={6}
                speed={35}
                colors={['#FFFFFF', '#E2E8F0', '#CBD5E1']}
                className="p-6 sm:p-7"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold text-white/90">
                      {item.code}
                    </span>
                    <p className="mt-4 text-sm font-semibold leading-relaxed text-white sm:text-[15px]">
                      {item.question}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-white/12 pt-4">
                    <p className="text-xs font-semibold text-white/60">Arah solusi</p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-white/90">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </PixelCard>
            ))}
          </div>
        </div>

        {/* Top Priorities Table — Warm Soft Off-White Surface (#F6F5F4 matching 03 Ideate) */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-extrabold text-[#212529]">
            Matriks Prioritas Fitur (P0–P2)
          </h3>
          <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#E2DFDC] bg-[#F6F5F4] shadow-[0_12px_32px_rgba(33,37,41,0.06)]">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2DFDC] bg-[#ECEAE7] text-xs font-bold text-[#495057]">
                  <th className="px-6 py-4">Prioritas</th>
                  <th className="px-6 py-4">Fitur Utama</th>
                  <th className="px-6 py-4">Dasar Keputusan Riset</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E3E0] bg-[#F6F5F4]">
                {PRIORITIES.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-[#EFECE9]">
                    <td className="px-6 py-4 align-top">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${row.badgeClass}`}
                      >
                        {row.tier}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-top font-semibold text-[#212529]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 align-top text-[#495057]">{row.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

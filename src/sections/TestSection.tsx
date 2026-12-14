import { Check, MessageSquareQuote, X } from 'lucide-react';
import { FigCraftCanvasViewer } from '../components/BoardShowcase';
import { ReflectiveCard } from '../components/ReflectiveCard';
import { siteConfig } from '../data/siteConfig';

const UT_TASKS = [
  {
    code: 'T1',
    task: 'Cari resep bahan "telur, nasi" memakai Rice Cooker & batas ≤ Rp 10.000',
    success: '100% (6/6)',
    time: '34 dtk',
    note: 'Filter alat & slider biaya langsung dipahami tanpa bantuan.',
  },
  {
    code: 'T2',
    task: 'Ubah takaran menjadi 35 porsi dan cek bahan pengganti',
    success: '100% (6/6)',
    time: '22 dtk',
    note: 'Chip porsi cepat & input kustom dinilai sangat membantu.',
  },
  {
    code: 'T3',
    task: 'Masuk Mode Memasak, ubah teks ke Besar, dan aktifkan panduan suara',
    success: '100% (6/6)',
    time: '19 dtk',
    note: 'Toggle Normal/Besar & kartu audio langsung terlihat jelas.',
  },
  {
    code: 'T4',
    task: 'Kirim ulasan bintang 5 disertai tag rasa cepat dan foto hasil masak',
    success: '100% (6/6)',
    time: '41 dtk',
    note: 'Chip tag rasa mempercepat penulisan ulasan secara signifikan.',
  },
  {
    code: 'T5',
    task: 'Buka Riwayat Memasak dan halaman Pengaturan dari Beranda',
    success: '67% → 100%',
    time: '48 → 16 dtk',
    note: 'Setelah duplikasi drawer avatar dihapus, seluruh tester berhasil mulus.',
  },
];

const BEFORE_AFTER_ROWS = [
  {
    aspect: 'Struktur Navigasi Profil',
    before: 'Avatar membuka Side Drawer terpisah yang isinya duplikat dengan tab Profil di bawah.',
    after:
      'Side Drawer dihapus; seluruh menu akun terpusat rapi di Profil Terpadu + Floating Bottom Nav 5 tab.',
  },
  {
    aspect: 'Tingkat Keberhasilan T5',
    before: '67% (4/6 tester ragu apakah harus mengetuk avatar atau tab bawah).',
    after: '100% (6/6 tester menyelesaikan dalam rata-rata 16 detik).',
  },
  {
    aspect: 'Skor SUS Keseluruhan',
    before: '78,5 / 100 (Iterasi 1)',
    after: '88,0 / 100 (Iterasi Final — Grade A / Excellent)',
  },
];

export function TestSection() {
  const { testerHighlight } = siteConfig;

  return (
    <section
      id="test"
      className="border-t border-[#E9ECEF] bg-white bg-grid-light py-24 text-[#212529] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Section Header (No stat counter column) */}
        <div className="max-w-2xl">
          <p className="font-display text-xl font-extrabold tracking-tight text-[#D9385A] sm:text-2xl">
            05 — Test
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-[#212529] sm:text-5xl">
            Usability Testing &amp; Iterasi Perbaikan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#495057]">
            Pengujian dilakukan secara <em>moderated usability testing</em> pada 6 partisipan yang
            mewakili ketiga persona (2 anak kos, 2 pekerja muda, dan 2 ibu rumah tangga) dengan 5
            skenario tugas inti.
          </p>
        </div>

        {/* Verified Usability Tester Bento — Flush-left & top-aligned directly with table below */}
        <div className="mt-14 grid items-start gap-7 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-8">
          <div>
            <ReflectiveCard
              name={testerHighlight.name}
              segment={testerHighlight.segment}
              participantId={testerHighlight.participantId}
              status={testerHighlight.status}
              susScore={testerHighlight.susScore}
              photo={testerHighlight.photo}
              sessionPhoto={testerHighlight.sessionPhoto}
            />
          </div>

          <div className="flex flex-col justify-between gap-5 lg:min-h-[453px]">
            {/* Separate Card 1: Sorotan Pengujian Responden & Quote */}
            <div className="flex flex-1 flex-col justify-center rounded-[24px] border border-[#E2DFDC] bg-[#F6F5F4] p-6 shadow-[0_12px_30px_rgba(33,37,41,0.05)] sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EBFBEE] px-3.5 py-1 text-xs font-bold text-[#237032]">
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  Sorotan Pengujian Responden
                </div>
              </div>

              <blockquote className="mt-4 font-display text-lg font-bold leading-relaxed text-[#212529] sm:text-xl">
                &ldquo;{testerHighlight.quote}&rdquo;
              </blockquote>
            </div>

            {/* Separate Cards 2 & 3: Umpan Balik Positif & Temuan Kritis Iterasi 1 */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[22px] border border-[#E2DFDC] bg-[#F6F5F4] p-5 shadow-[0_10px_26px_rgba(33,37,41,0.05)]">
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#2B8A3E]">
                  <Check className="h-4 w-4" />
                  Umpan Balik Positif
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#495057]">
                  Estimasi biaya per porsi di kartu awal, kalkulator porsi kustom 35 porsi, dan
                  toggle teks besar di Mode Memasak mendapat pujian tertinggi.
                </p>
              </div>

              <div className="rounded-[22px] border border-[#E2DFDC] bg-[#F6F5F4] p-5 shadow-[0_10px_26px_rgba(33,37,41,0.05)]">
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#D9385A]">
                  <X className="h-4 w-4" />
                  Temuan Kritis Iterasi 1
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#495057]">
                  2 dari 6 partisipan sempat bingung antara menu Side Drawer avatar di pojok kanan
                  atas dan tab Profil di navigasi bawah—menjadi fokus perbaikan utama.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Task Usability Testing Table — Matching #F6F5F4 Surface */}
        <div className="mt-14">
          <h3 className="font-display text-2xl font-extrabold text-[#212529]">
            Hasil Skenario Usability Testing (5 Task)
          </h3>
          <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#E2DFDC] bg-[#F6F5F4] shadow-[0_12px_32px_rgba(33,37,41,0.06)]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2DFDC] bg-[#ECEAE7] text-xs font-bold text-[#495057]">
                  <th className="px-6 py-4">Task</th>
                  <th className="px-6 py-4">Skenario Pengujian</th>
                  <th className="px-6 py-4">Tingkat Sukses</th>
                  <th className="px-6 py-4">Rata-rata Waktu</th>
                  <th className="px-6 py-4">Catatan Evaluasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E3E0] bg-[#F6F5F4]">
                {UT_TASKS.map((row) => (
                  <tr key={row.code} className="transition-colors hover:bg-[#EFECE9]">
                    <td className="px-6 py-4 align-top font-display font-bold text-[#D9385A]">
                      {row.code}
                    </td>
                    <td className="px-6 py-4 align-top font-semibold text-[#212529]">{row.task}</td>
                    <td className="px-6 py-4 align-top font-bold text-[#2B8A3E] tabular-nums whitespace-nowrap">
                      {row.success}
                    </td>
                    <td className="px-6 py-4 align-top text-[#495057] tabular-nums whitespace-nowrap">
                      {row.time}
                    </td>
                    <td className="px-6 py-4 align-top text-[#495057]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Before vs After Navigation Redesign */}
        <div className="mt-16">
          <div className="mb-5 max-w-2xl">
            <h3 className="font-display text-2xl font-extrabold text-[#212529]">
              Iterasi Desain: Before vs After Penyederhanaan Navigasi
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#495057]">
              Menjawab temuan Task 5, duplikasi <em>Side Drawer</em> pada avatar dihapus total dan
              disatukan ke dalam layar <strong>Profil Terpadu</strong> bersama{' '}
              <strong>Floating Frosted-Glass Bottom Navigation Bar</strong> 5 tab.
            </p>
          </div>

          <FigCraftCanvasViewer
            title={siteConfig.figcraftBoards.beforeAfter.title}
            subtitle={siteConfig.figcraftBoards.beforeAfter.subtitle}
            src={siteConfig.figcraftBoards.beforeAfter.src}
          />

          <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#E2DFDC] bg-[#F6F5F4] shadow-[0_12px_32px_rgba(33,37,41,0.06)]">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2DFDC] bg-[#ECEAE7] text-xs font-bold text-[#495057]">
                  <th className="px-6 py-4">Aspek Evaluasi</th>
                  <th className="px-6 py-4 text-[#911832]">Before (Iterasi 1)</th>
                  <th className="px-6 py-4 text-[#237032]">After (Iterasi Final)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E3E0] bg-[#F6F5F4]">
                {BEFORE_AFTER_ROWS.map((row) => (
                  <tr key={row.aspect} className="transition-colors hover:bg-[#EFECE9]">
                    <td className="px-6 py-4 font-semibold text-[#212529]">{row.aspect}</td>
                    <td className="px-6 py-4 text-[#495057]">{row.before}</td>
                    <td className="px-6 py-4 font-medium text-[#212529]">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Closing Reflection — Matching #F6F5F4 Surface */}
        <div className="mt-16 rounded-[28px] border border-[#E2DFDC] bg-[#F6F5F4] p-7 shadow-[0_12px_32px_rgba(33,37,41,0.06)] sm:p-10">
          <h3 className="font-display text-xl font-extrabold text-[#212529] sm:text-2xl">
            Kesimpulan &amp; Pembelajaran Utama
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#495057] sm:text-base">
            Merancang <strong className="text-[#212529]">Masak&apos;O</strong> membuktikan bahwa
            desain aplikasi kuliner yang berhasil bukan sekadar menampilkan foto makanan menarik,
            melainkan menghargai batasan nyata pengguna di dapur: uang makan terbatas, peralatan
            seadanya, dan tangan yang sibuk saat memasak. Iterasi sederhana seperti menghapus
            duplikasi navigasi dan menjaga konsistensi <em>Floating Bottom Navigation Bar</em>{' '}
            terbukti melompatkan skor SUS dari <strong>78,5</strong> ke <strong>88,0</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}

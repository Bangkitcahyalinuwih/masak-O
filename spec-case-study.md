# Spesifikasi UI/UX Case Study — Masak'O

> **Tagline:** *"Mari memasak hemat!"*  
> **Platform:** Aplikasi Mobile (iOS & Android, kanvas desain `390 × 844 px`)  
> **Dokumen ini** menjadi sumber kebenaran tunggal (*single source of truth*) untuk seluruh desain layar di FigCraft, papan UI Kit, serta pembangunan website presentasi *case study* Masak'O.

---

## 1. Identitas & Design System "Masak'O"

### 1.1 Identitas Merek & Arah Visual
- **Nama Produk:** Masak'O
- **Tagline:** Mari memasak hemat!
- **Karakter Visual (Editorial Kuliner Hangat):**
  Mengacu pada referensi visual [ref-style-1.jpeg](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/ref-style-1.jpeg), [ref-style-2.jpeg](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/ref-style-2.jpeg), dan struktur papan komponen [ref-ui-kit.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/ref-ui-kit.png), Masak'O memadukan **nuansa majalah kuliner editorial yang hangat** dengan **fungsionalitas aplikasi memasak harian yang ringkas dan hemat**:
  1. **Foto Makanan *Full-Bleed* & Kontras Kartu Bersih:** Foto hidangan asli tampil *full-bleed* di hero layar Welcome, Detail Resep, dan kartu sorotan, lalu bertransisi tegas ke permukaan kartu/lembar bawah (*bottom sheet*) berwarna Pure White (`#FFFFFF`) atau Soft Neutral (`#F8F9FA`) dengan sudut membulat besar (`28–32px` untuk lembar bawah, `16–18px` untuk kartu).
  2. **Tombol *Pill* Minimalis:** CTA utama berbentuk kapsul penuh (*full pill*, `border-radius: 9999px`) dengan latar Merah Berry (`#D9385A`) serta tombol sekunder bergaris tipis (`1px`–`1.5px`) seperti pada referensi visual.
  3. **Ikon Garis Tipis (*Thin-Line Iconography*):** Menggunakan ikon *outline* bersih dengan ketebalan goresan seragam `1.5px` (gaya Lucide/Phosphor Thin-Regular, ujung membulat) agar tidak menyaingi foto makanan, dengan aksen Merah Berry `#D9385A` pada tab aktif.
  4. **Efek Blur & Frosted Glass:** Menggunakan `Background blur` asli (`16–24px`), fill semi-transparan (`15–25%` putih atau `45–60%` `#212529`), dan *hairline stroke* `1px` `rgba(255,255,255,0.22)` pada elemen melayang (badge foto, tombol overlay, floating Bottom Nav, dark frosted backdrop di belakang Bottom Sheet).
  5. **Akun Pengguna Utama:** Seluruh mock UI menggunakan nama pengguna **`Bangkitscl`** (`Halo, Bangkitscl`, `bangkitscl@email.com`).

### 1.2 Palet Warna — Skema Merah Berry + Hijau Herbal (Skala 100–900)

Mengikuti struktur papan warna pada `refs/ref-ui-kit.png`, setiap kelompok warna memiliki tingkatan `100`–`900` beserta token kunci (*Key*) dan aturan penggunaannya:

#### A. Primary — Merah Berry / Crimson (Key: `P-500 #D9385A`)
Digunakan untuk tombol aksi primer (*CTA*), tab aktif, pengatur porsi aktif, progress bar Mode Masak, dan aksen merek utama.

| Token | Hex | Peran & Penggunaan |
| :--- | :--- | :--- |
| `P-100` | `#FCE8EC` | Latar *badge* sorotan, *chip* aktif lembut, kartu audio |
| `P-200` | `#F7C5D0` | Latar kartu peringatan halus, hover tint |
| `P-300` | `#F096AA` | Garis tepi aksen lembut, bar waveform sekunder |
| `P-400` | `#E6607E` | Status *hover* ringan, elemen dekoratif |
| **`P-500`** | **`#D9385A`** | **Key Primary — CTA pill utama, tab aktif, progress bar, aksen logo** |
| `P-600` | `#B82545` | *Pressed state* tombol Berry, tautan aktif |
| `P-700` | `#911832` | Teks aksen kontras tinggi di atas `P-100` |
| `P-800` | `#690E22` | Aksen gelap editorial |
| `P-900` | `#420613` | Teks pekat bernuansa berry |

#### B. Secondary — Hijau Herbal Segar (Key: `S-500 #69DB7C` & Teks Kontras: `S-700 #37B24D`)
Digunakan untuk status hemat (`Rp 6.000 / porsi`), kartu perkiraan biaya masak, centang bahan lengkap, dan pesan sukses.

| Token | Hex | Peran & Penggunaan |
| :--- | :--- | :--- |
| `S-100` | `#EBFBEE` | Latar *pill* harga hemat & kartu perkiraan biaya |
| `S-200` | `#D3F9D8` | Latar sorotan sukses lembut |
| `S-300` | `#B2F2BB` | Garis tepi kartu hemat & sukses |
| `S-400` | `#8CE99A` | Aksen indikator hemat di atas foto gelap |
| **`S-500`** | **`#69DB7C`** | **Key Secondary — Titik indikator segar, elemen grafis herbal** |
| `S-600` | `#51CF66` | Status aktif herbal, progress hemat |
| **`S-700`** | **`#37B24D`** | **Teks & badge kontras tinggi, slider biaya aktif** |
| `S-800` | `#2B8A3E` | Teks nominal biaya (`Rp 6.000 / porsi`) di atas `S-100` |
| `S-900` | `#237032` | Teks status sukses kontras maksimal |

#### C. Accent — Oranye Hangat & Merah Cabai (Rating `#FD7E14` & Peringatan `A-500 #E03131`)
Digunakan untuk bintang rating ulasan, waktu masak, catatan porsi besar, serta peringatan/error validasi.

| Token | Hex | Peran & Penggunaan |
| :--- | :--- | :--- |
| `A-100` | `#FFF4E6` | Latar kotak tips memasak & catatan porsi besar |
| `A-200` | `#FFE8CC` | Latar lencana penulis & sorotan hangat |
| `A-300` | `#FFD8A8` | Garis tepi kotak tips & lencana |
| `A-400` | `#FFA94D` | Sorotan hangat sekunder (Tertiary `#FD7E14` untuk bintang rating & waktu masak) |
| **`A-500`** | **`#E03131`** | **Key Accent — Peringatan, error validasi takaran, aksi hapus** |
| `A-600` | `#C92A2A` | *Pressed state* peringatan/error |
| `A-700` | `#A61E1E` | Teks error kontras tinggi |
| `A-800` | `#7D1414` | Teks peringatan pekat |

#### D. Neutral — Bersih Modern (`#FFFFFF` hingga `#212529`)
Memberikan kontras bersih antara foto kuliner *full-bleed* dengan permukaan kartu putih dan teks gelap yang tajam.

| Token | Hex | Peran & Penggunaan |
| :--- | :--- | :--- |
| **`N-100`** | **`#FFFFFF`** | **Permukaan kartu utama, *bottom sheet*, *input field*** |
| `N-200` | `#F8F9FA` | Latar kanvas utama layar aplikasi |
| `N-300` | `#E9ECEF` | Garis *border* kartu, *divider* tipis (`1px`), track non-aktif |
| `N-400` | `#DEE2E6` | *Border input* non-fokus, *handle bottom sheet* |
| `N-500` | `#ADB5BD` | Teks *placeholder*, ikon non-aktif |
| `N-600` | `#6C757D` | Teks deskripsi sekunder, metadata ulasan |
| `N-700` | `#495057` | Teks paragraf, daftar bahan, komentar |
| `N-800` | `#343A40` | Permukaan gelap sekunder |
| **`N-900`** | **`#212529`** | **Anchor Dark Neutral — Judul utama, teks isi primer, latar gelap & scrim** |

> **Catatan Aksesibilitas Kontras (WCAG AA):** Teks utama `#212529` di atas `#FFFFFF` memiliki rasio kontras `15.4:1`; `#FFFFFF` di atas Merah Berry `#D9385A` sebesar `4.6:1`; teks `#2B8A3E` di atas Hijau Herbal lembut `#EBFBEE` sebesar `4.6:1`.

### 1.3 Tipografi

| Peran | Keluarga Font | Berat (*Weight*) | Ukuran / *Line-Height* | *Letter-Spacing* | Penggunaan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Editorial** | Roboto Slab | Bold (`700`) | `30px / 36px` | `-0.02em` | Judul layar Welcome, sorotan resep penuh |
| **Heading 1 (H1)** | Roboto Slab | Bold (`700`) | `26px / 32px` | `-0.015em` | Judul resep di Detail Resep, instruksi besar Mode Masak |
| **Heading 2 (H2)** | Roboto Slab | SemiBold (`600`) | `22px / 28px` | `-0.01em` | Sapaan Beranda (`Halo, Bangkitscl`), judul layar utama |
| **Heading 3 (H3)** | Roboto Slab | SemiBold (`600`) | `18px / 24px` | `-0.005em` | Judul seksi (`Resep Populer`, `Resep Terbaru`) |
| **Heading 4 (H4)** | Roboto Slab | Bold (`700`) | `16px / 22px` | `0em` | Judul kartu resep |
| **Body Large** | Plus Jakarta Sans | Regular (`400`) | `16px / 24px` | `0em` | Langkah memasak Mode Masak, isi artikel/tips |
| **Body Regular** | Plus Jakarta Sans | Regular (`400`) | `14px / 21px` | `0em` | Daftar bahan, komentar ulasan, teks form |
| **Body Medium / UI** | Plus Jakarta Sans | Medium (`500`) | `14px / 20px` | `0em` | Takaran bahan (`500 g`, `3 sdm`), harga (`Rp 6.000 / porsi`), tab |
| **Button / CTA** | Plus Jakarta Sans | Bold (`700`) | `14px / 20px` | `0.01em` | Label tombol *pill* (`Mulai Masak`, `Terbitkan Resep`) |
| **Caption / Meta** | Plus Jakarta Sans | Medium (`500`) | `12px / 16px` | `0.01em` | Waktu masak, jumlah ulasan, chip filter, label Bottom Nav |
| **Overline Editorial** | Plus Jakarta Sans | Bold (`700`) | `11px / 14px` | `0.12em` | Label kategori huruf kapital di atas foto (`RESEP HEMAT`) |

> **Aturan Numerik:** Gunakan `font-variant-numeric: tabular-nums` pada seluruh nominal biaya (`Rp 6.000`), takaran bahan, pengatur porsi (`1`, `5`, `20`, `50`), dan angka statistik penulis agar sejajar rapi saat nilai berubah dinamis.

### 1.4 Grid, Spasi, Radius & Aturan Presentasi Frame (Mobile `390 × 844 px`)
- **Grid:** 4 kolom, *margin* horizontal `20px`, *gutter* `16px`.
- **Aturan Presentasi Mockup (WAJIB):**
  - **Top Safe-Area Dynamic Island (`56px`):** Seluruh layar non-full-bleed maupun kontrol atas layar full-bleed wajib memiliki jarak aman atas `56px` agar judul dan tombol atas tidak tertutup Dynamic Island pada preview iPhone 15 Pro.
  - **Vertical Scroll & Fixed Bottom Nav:** Layar berkonten panjang (Beranda, Koleksi Saya, Ulasan & Komentar, Statistik, Profil) menggunakan scroll container `overflow: "vertical"` dengan Floating Frosted-Glass Bottom Navigation Bar / Sticky CTA tetap (*fixed*) di atasnya.
  - **Avatar Maskot Netral (All-Gender):** Seluruh avatar akun `Bangkitscl` menggunakan ilustrasi karakter/maskot koki netral (bukan foto bergender tertentu).
  - **Tanpa Status Bar & Home Indicator:** Jangan menggambar Status Bar (`9:41`, sinyal, baterai) maupun garis Home Indicator bawah di dalam frame.
  - **Tanpa Label Teks Ganda:** Jangan membuat layer teks judul terpisah di luar frame; cukup gunakan nama Frame FigCraft (`S-xx · Nama Layar`).
  - **Jarak Antar Frame:** `80px` horizontal, `100px` vertikal antar baris batch.
- **Skala Spasi (4pt base):** `4`, `8`, `12`, `16`, `20`, `24`, `32`, `40`, `48px`.
- **Border Radius:** Input & kartu mini `12–14px`, kartu resep `18px`, *bottom sheet* atas `28–32px`, tombol & *filter chip* `9999px` (pill).
- **Elevasi:** Kontras bersih (`#FFFFFF` di atas `#F8F9FA` dengan *border* `1px solid #E9ECEF`) serta bayangan lembut `0 8px 24px rgba(33, 37, 41, 0.08)` untuk kartu melayang dan *floating Bottom Nav*.

---

## 2. Konten Lengkap 5 Tahap Design Thinking

### 2.0 Ringkasan Proyek (*Project Overview*)

| Atribut | Detail |
| :--- | :--- |
| **Nama Proyek** | Masak'O — Aplikasi Resep Masakan Hemat, Adaptif Porsi, & Panduan Suara |
| **Peran** | UI/UX Designer & UX Researcher |
| **Durasi / Timeline** | 5 Minggu (Minggu 1: Empathize & Riset · Minggu 2: Define & IA · Minggu 3: Wireflow & Ideate · Minggu 4: UI Kit & Prototype Hi-Fi · Minggu 5: Usability Testing & Iterasi) |
| **Perangkat & Tools** | FigCraft (Wireframe, UI Kit, High-Fidelity Prototype), Notion (Sintesis Riset), Google Forms & Zoom (Survei & Wawancara), Maze / Prototipe Interaktif (Usability Testing) |
| **9 Fitur Utama** | (1) Login & Verifikasi OTP, (2) Beranda Hemat, (3) Cari Berbasis Bahan + Filter Alat Dapur & Biaya, (4) Detail Resep + Kalkulator Porsi & Bahan Pengganti, (5) Mode Memasak Teks Besar & Panduan Suara, (6) Ulasan Foto & Tag Cepat, (7) Tulis Resep + Mode Dikte Suara, (8) Koleksi & Statistik Penulis, (9) Profil Terpadu |

#### 3 Tujuan Desain Utama (*Design Goals*)
1. **Menghilangkan Hambatan Memasak Hemat:** Membantu pengguna menemukan resep yang cocok dengan isi kulkas, keterbatasan alat dapur (seperti *rice cooker* saja), dan batas anggaran per porsi dalam waktu kurang dari 30 detik.
2. **Menjamin Keberhasilan Masak di Berbagai Skala Porsi:** Menyediakan kalkulator porsi otomatis (`1`, `5`, `20`, `50`, hingga porsi kustom) lengkap dengan estimasi biaya, saran bahan pengganti, dan Mode Memasak *hands-free* berpanduan suara agar tangan basah/berminyak tidak mengganggu proses memasak.
3. **Mendorong Ekosistem Berbagi Resep yang Inklusif:** Mempermudah siapa pun—termasuk ibu rumah tangga yang sibuk—untuk menuliskan resep lewat Mode Dikte Suara dengan validasi takaran otomatis serta melihat dampak nyata resepnya melalui Statistik Penulis dan ulasan foto *recook*.

---

### 2.1 Tahap 1 — Empathize (Empati & Riset Pengguna)

#### Metodologi Riset
1. **Survei Skrining Kuantitatif (`n = 42` responden):** Dilakukan secara daring selama 4 hari terhadap anak kos, pekerja muda, dan ibu rumah tangga usia 19–45 tahun untuk memetakan frekuensi memasak, pengeluaran makan harian, alat dapur yang dimiliki, dan keluhan utama terhadap aplikasi resep yang ada.
2. **Wawancara Mendalam (*In-Depth Interview*, `n = 9` partisipan):** Masing-masing 3 partisipan mewakili segmen anak kos, pekerja muda, dan ibu rumah tangga (durasi 30–40 menit per sesi) guna menggali kebiasaan nyata di dapur—mulai dari menentukan menu, menskalakan bumbu, hingga kendala menatap layar ponsel saat memasak.
3. **Analisis Kompetitor Singkat:** Membandingkan pola penemuan resep, penyajian biaya, kalkulator porsi, dan fitur kontribusi penulis pada platform resep populer (Cookpad, Yummy App, Tastemade) untuk menemukan celah (*gap*) fitur hemat dan aksesibilitas dapur.

#### 3 Persona Pengguna

##### Persona 1 — Raka Pratama (Anak Kos / Mahasiswa Rantau)
- **Demografi:** 20 tahun, Mahasiswa Teknik Semester 4, tinggal di kos dengan dapur terbatas (hanya punya *rice cooker* & panci listrik).
- **Anggaran Makan:** Rp 15.000–Rp 25.000/hari (target masak `< Rp 8.000/porsi`).
- **Tujuan:** Memasak makanan mengenyangkan dari bahan tersisa (telur, nasi, sayur murah) tanpa harus membeli bumbu mahal atau peralatan baru.
- **Frustrasi (*Pain Points*):**
  - Aplikasi resep sering menampilkan menu yang butuh oven/blender atau 15 jenis bumbu padahal ia hanya punya *rice cooker*.
  - Tidak ada estimasi biaya per porsi sehingga sering kaget saat belanja bahan.
  - Bingung mengganti bahan yang tidak ada di kosan (misalnya pengganti saus tiram atau mentega).

##### Persona 2 — Dila Anindya (Pekerja Muda / *Hybrid Worker*)
- **Demografi:** 25 tahun, Staf Pemasaran, tinggal sendiri di apartemen studio, waktu masak sempit (maksimal 20–30 menit sepulang kerja).
- **Anggaran Makan:** Ingin menghemat ongkos pesan-antar (*food delivery*) dengan *meal prep* 2–5 porsi.
- **Tujuan:** Mencari resep cepat berbasis bahan di kulkas, mengikuti instruksi tanpa terus-menerus menyentuh layar saat tangan kotor, dan melihat ulasan jujur apakah rasanya benar-benar pas.
- **Frustrasi (*Pain Points*):**
  - Layar ponsel sering mati sendiri (*auto-lock*) di tengah memasak, teks langkah terlalu kecil saat diletakkan agak jauh dari kompor.
  - Tangan berminyak harus menggulir layar berulang kali.
  - Resep terlihat bagus di foto, tetapi sulit memastikan apakah takarannya akurat bagi pemula tanpa ulasan foto hasil masakan orang lain.

##### Persona 3 — Ibu Sari Wulandari (Ibu Rumah Tangga & Pengelola Pesanan Rumahan)
- **Demografi:** 38 tahun, Ibu dari 2 anak, rutin memasak untuk keluarga (5 porsi) serta sesekali menerima pesanan syukuran/arisan (20–50 porsi).
- **Tujuan:** Mengatur takaran bahan & perhitungan modal masakan secara akurat saat berpindah dari porsi harian ke porsi besar, menyimpan koleksi resep andalan, dan berbagi resep rumahan miliknya ke komunitas tanpa ribet mengetik panjang.
- **Frustrasi (*Pain Points*):**
  - Menghitung manual konversi takaran dan modal untuk 20–50 porsi sangat rawan salah (terlalu asin atau kurang bumbu).
  - Ingin mencatat resep keluarga saat sedang memasak, tetapi mengetik satu per satu bahan dan langkah terasa lama dan melelahkan.
  - Kurang termotivasi mengunggah resep karena tidak tahu apakah resepnya benar-benar bermanfaat dan dimasak ulang oleh orang lain.

#### Temuan Kunci Wawancara (*Key Interview Insights*)
1. **81% responden membatalkan niat memasak** karena bahan di resep tidak cocok dengan isi kulkas atau membutuhkan alat masak yang tidak mereka miliki.
2. **Transparansi biaya adalah pemicu klik nomor satu** bagi anak kos dan pekerja muda—menampilkan `Rp 6.000 / porsi` langsung di kartu resep jauh lebih relevan dibanding jumlah kalori saja.
3. **Skalabilitas porsi bukan sekadar perkalian linear:** Partisipan porsi besar menekankan perlunya peringatan praktis (*"Porsi besar: tambahkan bumbu bertahap, cicipi tiap tahap"*) selain konversi angka otomatis.
4. **Dapur adalah lingkungan *hands-busy*:** 7 dari 9 partisipan mengeluhkan layar mati sendiri dan tangan basah saat membaca langkah, sehingga **teks besar + panduan suara (TTS) + layar tetap menyala** menjadi kebutuhan utama.
5. **Hambatan menulis resep ada di input manual:** Calon penulis resep berhenti di tengah jalan karena repot mengetik bahan, satuan, dan langkah—**dikte suara dengan pemeriksa takaran otomatis** mempercepat penerbitan resep secara signifikan.

---

### 2.2 Tahap 2 — Define (Perumusan Masalah)

#### Problem Statement
> **Anak kos, pekerja muda, dan ibu rumah tangga di Indonesia** membutuhkan cara yang **cepat, transparan biaya, dan bebas repot di dapur** untuk menemukan, menyesuaikan porsi/bahan, memasak, dan membagikan resep rumahan, karena aplikasi resep saat ini **tidak menyaring keterbatasan alat dapur dan anggaran, tidak membantu konversi porsi besar maupun substitusi bahan, serta masih menuntut interaksi layar manual saat tangan sedang sibuk memasak.**

#### 3 Pertanyaan *How Might We* (HMW)
1. **HMW #1 (Penemuan Hemat & Relevan):** *Bagaimana kita dapat membantu pengguna menemukan resep yang sesuai dengan bahan yang tersedia, alat dapur yang dimiliki, dan batas biaya per porsi dalam hitungan detik?*
2. **HMW #2 (Eksekusi Dapur Tanpa Hambatan):** *Bagaimana kita dapat memastikan pengguna berhasil memasak—baik 1 porsi maupun 50 porsi—dengan takaran adaptif, saran pengganti bahan, serta panduan teks besar dan suara tanpa perlu sering menyentuh layar?*
3. **HMW #3 (Komunitas & Kontribusi Rendah Hambatan):** *Bagaimana kita dapat mendorong pengguna membagikan ulasan autentik dan menerbitkan resep buatan sendiri dengan cepat melalui dikte suara serta menunjukkan apresiasi dampak resepnya?*

#### Prioritas Utama (*Top Priorities* — MVP)
| Prioritas | Inisiatif Fitur | Dampak Pengguna | Hubungan ke HMW |
| :---: | :--- | :--- | :--- |
| **P0 (Wajib)** | Pencarian berbasis bahan + Filter Alat Dapur (`Rice Cooker`, `Wajan`, `Oven`), Waktu Masak, & Slider Biaya/Porsi | Mengatasi 81% kegagalan pilih resep di awal | HMW #1 |
| **P0 (Wajib)** | Detail Resep dengan Pengatur Porsi (`1/5/20/50/kustom`), Perkiraan Biaya Dinamis, & Saran Bahan Pengganti | Akurasi belanja & keberhasilan masak segala porsi | HMW #1, #2 |
| **P0 (Wajib)** | Mode Memasak Teks Besar + Panduan Suara (TTS) + *Keep Screen Awake* | Solusi langsung masalah tangan basah & layar redup | HMW #2 |
| **P1 (Tinggi)** | Beranda Hemat dengan kartu estimasi harga, Login/OTP cepat, & Koleksi (`Tersimpan / Resep Saya / Disalin`) | Retensi harian & kemudahan akses ulang resep | HMW #1, #3 |
| **P1 (Tinggi)** | Ulasan Foto Hasil Masakan + Tag Cepat (`Hemat`, `Pas rasanya`, `Porsi akurat`) | Membangun kepercayaan sebelum mulai memasak | HMW #3 |
| **P1 (Tinggi)** | Tulis Resep Terstruktur + Mode Dikte Suara (validasi takaran wajib) & Statistik Penulis | Meningkatkan pasokan resep lokal berkualitas | HMW #3 |
| **P2 (Iterasi)** | Profil Terpadu & Penyederhanaan Navigasi (menghapus duplikasi Side Drawer vs Bottom Nav) | Mengurangi kebingungan navigasi hasil temuan UT | Pengalaman menyeluruh |

---

### 2.3 Tahap 3 — Ideate (Ideasi, User Flow, IA, & UI Kit)

#### Ringkasan 7 User Flow (Sesuai Wireflow di `refs/`)

1. **Alur 1 — Login / Daftar & Verifikasi OTP** ([wireflow-1-login-daftar.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-1-login-daftar.png))  
   `Mulai` → Layar Welcome (*Masuk* / *Daftar*) →
   - *Jalur Masuk:* Input Email & Kata Sandi (atau Google/Facebook) → Klik `Masuk` → **Beranda**.
   - *Jalur Daftar:* Input Nama Lengkap, Email, Kata Sandi, Konfirmasi, centang pembaruan → Klik `Daftar` → Layar **Verifikasi OTP** (4 digit ke email) → Klik `Lanjutkan` → Layar **Verifikasi Selesai** (transisi otomatis tanpa tombol) → **Beranda**.

2. **Alur 2 — Cari Resep Berbasis Bahan & Filter Alat/Biaya** ([wireflow-2-3-cari-koleksi.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-2-3-cari-koleksi.png))  
   `Beranda` → Klik *search bar* → Layar **Cari Resep** (Pencarian terakhir & Bahan sering dicari) → Ketik bahan (mis. `telur, nasi`) + Enter → Pratinjau hasil dengan filter cepat (`Alat yang saya punya`: Rice Cooker/Wajan/Oven & `Urutkan hasil`: Waktu masak/Biaya/Kecocokan) → Klik ikon Filter → **Bottom Sheet Filter Lanjutan** (Slider `Biaya per porsi Rp 10.000`, Waktu masak, Alat dapur, Urutkan) → Klik `Selesai` → **Hasil Pencarian Terfilter** (chip aktif `Rice Cooker ×`, `< Rp 10.000 ×`, "5 resep ditemukan") → Pilih kartu resep → **Detail Resep**.

3. **Alur 3 — Lihat Resep Lewat Menu Koleksi & Cek Kalkulator Porsi** ([wireflow-2-3-cari-koleksi.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-2-3-cari-koleksi.png))  
   `Beranda` → Klik tab `Koleksi` di Bottom Nav → **Koleksi Saya** (3 sub-tab: `Tersimpan`, `Resep saya`, `Disalin` lengkap dengan atribusi `Disalin dari [penulis asli]`) → Pilih resep → **Detail Resep** → (1) Atur porsi (`1`, `5`, `20`, `50`, atau input kustom `35`) → (2) Cek **Perkiraan Biaya Masak** (total & per porsi) serta **Daftar Bahan** & saran **Bahan Pengganti** yang otomatis menyesuaikan.

4. **Alur 4 — Memasak dengan Panduan (Mode Masak Teks Besar & Suara)** ([wireflow-4-5-masak-ulasan.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-4-5-masak-ulasan.png))  
   `Beranda` → Pilih resep → **Detail Resep** → Atur jumlah porsi → Cek takaran & biaya → Klik `Mulai Masak` → **Mode Masak** (progress langkah, judul instruksi besar, *chip* takaran bahan langkah aktif, catatan porsi besar, indikator suara `Sedang dibacakan` dengan *waveform*, status `Layar tetap menyala`, kontrol bawah `Kembali`, `Jeda Suara`, `Lanjut`) → Lanjut hingga langkah terakhir → **Selesai Masak**.

5. **Alur 5 & 5b — Beri Ulasan dengan Foto & Lihat Ulasan** ([wireflow-4-5-masak-ulasan.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-4-5-masak-ulasan.png) & [wireflow-5b-6-ulasan-tulis.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-5b-6-ulasan-tulis.png))  
   - *Alur 5 (Pasca Memasak):* Langkah terakhir Mode Masak → Layar **Selesai Masak** → Klik `Beri ulasan` → Layar **Beri Ulasan** (pilih 1–5 bintang, pilih tag cepat, tulis komentar, unggah foto hasil masakan `+ Tambah`) → Klik `Kirim ulasan` → Kembali ke **Detail Resep** dengan rating & jumlah ulasan terbarui.
   - *Alur 5b (Dari Detail Resep):* **Detail Resep** → Klik `Lihat ulasan` → Layar **Ulasan & Komentar** (rating agregat `4,5 ★ · 28 ulasan`, filter tag cepat, kartu komentar pengguna) → Klik `Beri ulasan` → Layar **Beri Ulasan** → `Kirim ulasan`.

6. **Alur 6 — Tulis & Terbitkan Resep (+ Mode Dikte Suara & Statistik)** ([wireflow-5b-6-ulasan-tulis.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-5b-6-ulasan-tulis.png))  
   `Beranda` → Klik tab `Tulis` di Bottom Nav → **Tulis Resep — Bahan & Biaya** (daftar bahan tervalidasi `✓`, validasi bahan belum lengkap beserta pilihan satuan `sdt · sdm · siung · butir · gram`, kolom `Saran pengganti`, & `Perkiraan Biaya`) → Klik `Lanjut Langkah` → **Tulis Resep — Langkah & Foto** (unggah foto, daftar langkah, `+ Langkah`, pilihan `Rekam Suara` atau langsung `Terbitkan Resep`) →
   - *Jalur Dikte Suara:* Klik `Rekam Suara` → Layar **Mode Dikte Suara** (tombol besar `MIC`, transkripsi otomatis, pemeriksaan takaran bahan wajib `✓` dan `! [Angka][Satuan]`, strip foto langkah berurutan) → Klik `Terbitkan resep` → **Statistik Penulis** (`Sudah dipakai 10 orang`, metrik `Dilihat / Disimpan / Dimasak`, grafik batang, galeri foto masakan, Lencana Penulis, & akses komentar).

7. **Alur 7 — Menu & Profil Terpadu** ([wireflow-7-menu-profil.png](file:///home/cplesples/Documents/Kuliah/semestar-3/mk-uiux/case-study-resep/refs/wireflow-7-menu-profil.png))  
   - *Versi Awal (Before):* Mengetuk Avatar di Beranda membuka Side Drawer berisi `Beranda`, `Tulis resep`, `Statistik penulis`, `Koleksi saya`, `Bantuan`, `Pengaturan`, `Keluar`, sementara Bottom Nav sudah memiliki tab `Profil` yang menampilkan ringkasan statistik dan menu akun.
   - *Versi Final (After Iterasi UT):* Side Drawer yang redundan dihapus; mengetuk Avatar di kanan atas Beranda langsung membawa pengguna ke **Profil Terpadu** (sama dengan tab `Profil`), yang menyatukan statistik akun, `Edit profil`, `Alat dapur saya`, `Pengaturan`, `Bantuan`, dan `Keluar`.

#### Information Architecture (IA)

```text
Masak'O Mobile App
├── Autentikasi (Pre-Login)
│   ├── Welcome / Onboarding ("Mari memasak hemat!")
│   ├── Masuk (Email/Sandi, Google, Facebook, Lupa Kata Sandi)
│   └── Daftar → Verifikasi OTP (4 Digit) → Verifikasi Selesai (Auto)
│
└── Navigasi Utama (Bottom Navigation Bar — 5 Tab)
    ├── 1. Beranda
    │   ├── Header Sapaan & Pintasan Avatar (→ Profil Terpadu)
    │   ├── Search Bar → Cari Resep → Filter Cepat → Bottom Sheet Filter → Hasil Pencarian
    │   ├── Filter Cepat Alat Dapur & Urutkan
    │   ├── Seksi Resep Populer & Resep Terbaru
    │   └── Detail Resep
    │       ├── Pengatur Porsi (1 / 5 / 20 / 50 / Kustom) + Kalkulator Biaya
    │       ├── Daftar Bahan + Saran Bahan Pengganti (Sheet/Tooltip)
    │       ├── Ulasan & Komentar → Beri Ulasan (Foto & Tag Cepat)
    │       └── Mode Memasak (Teks Besar + Panduan Suara) → Selesai Masak → Beri Ulasan
    │
    ├── 2. Tulis
    │   ├── Tahap 1: Info Dasar, Bahan-Bahan, Saran Pengganti & Perkiraan Biaya
    │   ├── Tahap 2: Langkah Memasak & Unggah Foto
    │   └── Mode Dikte Suara (MIC + Transkripsi + Validasi Takaran Wajib)
    │
    ├── 3. Statistik (Statistik Penulis)
    │   ├── Pemilih Resep & Banner Dampak ("Sudah dipakai X orang")
    │   ├── Ringkasan Metrik (Dilihat, Disimpan, Dimasak) & Grafik Batang
    │   └── Galeri Foto Recook, Lencana Penulis, & Semua Komentar
    │
    ├── 4. Koleksi (Koleksi Saya)
    │   ├── Sub-tab: Tersimpan
    │   ├── Sub-tab: Resep Saya
    │   └── Sub-tab: Disalin (dengan atribusi penulis asli)
    │
    └── 5. Profil (Profil Terpadu)
        ├── Avatar, Nama Pengguna & Statistik Ringkas (Resep, Dilihat, Dimasak)
        ├── Edit Profil & Preferensi Alat Dapur Saya
        ├── Pengaturan (Suara Panduan, Notifikasi)
        ├── Bantuan & FAQ
        └── Keluar
```

#### Daftar Komponen UI Kit (Mengacu Struktur `refs/ref-ui-kit.png`)
1. **Foundations:** Skala Warna (`Primary`, `Secondary`, `Accent Gold`, `Accent Herb`, `Neutral` 100–900), Spesimen Tipografi (`Roboto Slab` & `Plus Jakarta Sans`), Grid & Elevasi.
2. **Ikon Garis Tipis (`1.5px`, 24px & 20px):** Navigasi (`Home`, `PenTool`, `BarChart2`, `Bookmark`, `User`), Dapur (`Flame`, `Utensils`, `Clock`, `Wallet`, `SlidersHorizontal`), Interaksi (`Search`, `Mic`, `Volume2`, `Pause`, `Camera`, `Star`, `Heart`, `Copy`, `Share2`, `CheckCircle`, `AlertCircle`, `ChevronLeft`, `X`).
3. **Tombol (*Buttons*):** Primary Pill Solid (`#1A1A1A`), Accent Pill (`#D95D39`), Secondary Outline Pill, Ghost Text Link, Icon Circle Button (overlay di atas foto), Tombol MIC Dikte Suara (aktif/rekam dengan cincin denyut).
4. **Input & Form:** Text Input (default, focus, error), Password Input, Kotak OTP 4-Digit, Search Bar Pill, Slider Rentang Biaya per Porsi, Checkbox & Unit Selector Pills (`sdt`, `sdm`, `siung`, `butir`, `gram`, `ml`).
5. **Chips & Badges:** Filter Chip (default/aktif/removable `×`), Price Hemat Badge (`Rp 6.000 / porsi` — Herb Green), Rating Badge (`★ 4,5`), Tag Porsi (`Cocok untuk 1 orang`, `Cocok untuk acara`), Tag Cepat Ulasan, Atribusi Salin (`Disalin dari ...`), Validasi Bahan (`✓ Lengkap` vs `! Belum lengkap`).
6. **Kartu (*Cards*):** Kartu Resep Horizontal (Beranda/Hasil Cari/Koleksi), Kartu Resep Editorial Hero (Full-bleed), Kartu Kalkulator Porsi & Biaya, Kartu Bahan + Pengganti, Kartu Status Suara Mode Masak (*Waveform*), Kartu Ulasan Pengguna + Thumbnail Foto, Kartu Metrik Statistik Penulis.
7. **Navigasi & Overlay:** Bottom Navigation Bar (5 tab), Top App Bar (Back + Title + Action), Segmented Progress Bar (Mode Masak & Tulis Resep), Bottom Sheet Filter Lanjutan, Toast / Snackbar konfirmasi.

---

### 2.4 Tahap 4 — Prototype (Alur Interaksi Utama)

Prototipe *high-fidelity* Masak'O dirancang untuk menguji 5 alur interaksi kritis secara realistis di perangkat mobile (`390 × 844 px`):
1. **Onboarding & Autentikasi Tanpa Gesekan:** Layar Welcome menampilkan foto hidangan rumahan *full-bleed* dengan tombol *pill* Masuk/Daftar; alur Daftar menyertakan input OTP 4 digit dan layar *Verifikasi Selesai* yang otomatis mengantar pengguna ke Beranda dalam 1,5 detik.
2. **Penemuan Resep Berbasis Kondisi Dapur:** Pengguna mengetik bahan seadanya (`telur, nasi`), lalu memfilter alat (`Rice Cooker`) dan menggeser *slider* biaya maksimal `Rp 10.000 / porsi` pada *Bottom Sheet*. Chip filter aktif tampil di atas hasil sehingga mudah dilepas dengan satu ketukan (`×`).
3. **Kalkulator Porsi Real-Time & Substitusi Bahan:** Di Detail Resep, mengetuk *pill* porsi (`1`, `5`, `20`, `50`) atau mengetik angka kustom (`35`) langsung memperbarui **Perkiraan Biaya Total & per Porsi** serta takaran seluruh bahan. Bahan yang memiliki alternatif menampilkan tautan/chip `Ganti` (contoh: *Saus Tiram → Kecap Asin + Gula Merah*).
4. **Mode Memasak *Hands-Free*:** Menekan `Mulai Masak` membuka layar khusus kontras tinggi dengan huruf besar (`26px` judul langkah), daftar takaran yang hanya relevan dengan langkah aktif, *waveform* panduan suara otomatis (*Text-to-Speech*), dan indikator *Layar tetap menyala*. Kontrol bawah berukuran lebar (`48px` tinggi) agar mudah ditekan dengan siku atau ujung jari basah.
5. **Siklus Komunitas (Ulasan Foto → Tulis via Dikte Suara → Statistik):** Selesai memasak, pengguna langsung diarahkan memberi bintang, memilih tag cepat, dan mengunggah foto hasil masakan. Saat menulis resep baru, pengguna dapat beralih ke **Mode Dikte Suara**—sistem mentranskripsi ucapan dan menandai bahan yang belum memiliki angka/satuan (`! Garam [Angka][Satuan]`) dengan sorotan Warm Terracotta sebelum resep diterbitkan ke halaman **Statistik Penulis**.

---

### 2.5 Tahap 5 — Test (Usability Testing & Iterasi)

#### Skenario Usability Testing
- **Metode:** *Moderated Remote & In-Person Usability Testing* menggunakan prototipe interaktif resolusi tinggi.
- **Partisipan:** 6 responden (2 anak kos, 2 pekerja muda, 2 ibu rumah tangga) yang belum pernah melihat prototipe sebelumnya.
- **Metrik Evaluasi:** *Task Completion Rate* (TCR), rata-rata waktu penyelesaian (*Time on Task*), *Single Ease Question* (SEQ, skala 1–7), dan skor *System Usability Scale* (SUS).

#### 5 Tugas Pengujian & Tabel Hasil

| No | Skenario Tugas (*Task*) | Target Alur | Tingkat Keberhasilan (TCR) | Rata-rata Waktu | Skor SEQ (1–7) | Status |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **T1** | Daftar akun baru, masukkan kode OTP, lalu cari resep berbahan `telur, nasi` yang bisa dimasak dengan `Rice Cooker` di bawah `Rp 10.000 / porsi`. | Alur 1 & Alur 2 | 100% (6/6) | 48 detik | 6,5 | Berhasil Lancar |
| **T2** | Buka resep `Ayam Kecap Rumahan` dari Koleksi, ubah porsi menjadi `20 orang`, cek perkiraan biaya, dan lihat saran pengganti salah satu bahan. | Alur 3 | 100% (6/6) | 22 detik | 6,7 | Berhasil Lancar |
| **T3** | Jalankan **Mode Masak** dengan panduan suara hingga langkah terakhir, lalu kirim ulasan berbintang 5 lengkap dengan foto masakan dan tag cepat. | Alur 4 & Alur 5 | 100% (6/6) | 54 detik | 6,3 | Berhasil (catatan minor di transisi akhir) |
| **T4** | Tulis resep baru menggunakan **Mode Dikte Suara**, lengkapi takaran bahan yang ditandai kurang lengkap, lalu terbitkan hingga melihat halaman Statistik Penulis. | Alur 6 | 83% (5/6) | 71 detik | 5,8 | Perlu kejelasan label header layar Dikte |
| **T5** | Dari Beranda, buka halaman `Pengaturan` dan `Koleksi Saya` untuk memeriksa resep yang tersimpan. | Alur 7 | 67% (4/6) langsung, 33% (2/6) ragu | 29 detik | 4,7 | **Temuan Kritis — Duplikasi Navigasi** |

- **Skor SUS Keseluruhan (Iterasi 1):** `78,5` (Kategori *Good*) → meningkat menjadi **`88,0` (Kategori *Excellent*)** setelah perbaikan iterasi pada T4 & T5 (verifikasi ulang kepada 4 partisipan).

#### Ringkasan Feedback Pengguna
- **Umpan Balik Positif:**
  - *"Harga per porsi langsung kelihatan di halaman awal, ini yang paling dicari anak kos."* (P1 — Anak Kos)
  - *"Pengatur porsi 20 dan 50 orang plus tips cicipi bertahap sangat membantu untuk pesanan arisan."* (P5 — Ibu Rumah Tangga)
  - *"Mode Masak hurufnya gede dan dibacakan, jadi tidak perlu pegang HP terus waktu menumis."* (P3 — Pekerja Muda)
- **Temuan Kritis yang Diperbaiki:**
  1. **Kebingungan Duplikasi Navigasi (T5):** 4 dari 6 partisipan bingung mengapa mengetuk **Avatar** di pojok kanan atas Beranda membuka *Side Drawer* yang isinya sama persis dengan 5 tab di Bottom Navigation (`Beranda`, `Tulis`, `Statistik`, `Koleksi`, `Profil`), bahkan ada dua jalan berbeda menuju `Pengaturan` dan `Koleksi Saya`.
  2. **Inkonsistensi Label & Layar Transisi (T3 & T4):** Pada wireframe awal, layar Mode Dikte Suara masih bertuliskan judul `< Detail Resep` sehingga membuat 1 partisipan mengira keluar dari form Tulis Resep; selain itu, layar `Selesai Masak` terasa kosong sehingga perlu ringkasan apresiasi singkat sebelum ajakan memberi ulasan.

#### Perbaikan Konkret: Before vs After (Penyederhanaan Duplikasi Navigasi)

| Aspek | **Before (Wireframe Awal — Alur 7)** | **After (Iterasi High-Fidelity Final)** |
| :--- | :--- | :--- |
| **Pemicu Avatar di Header Beranda** | Membuka **Side Drawer** berisi 7 tautan (`Beranda`, `Tulis resep`, `Statistik penulis`, `Koleksi saya`, `Bantuan`, `Pengaturan`, `Keluar`). | **Side Drawer dihapus sepenuhnya.** Mengetuk Avatar langsung mengarah ke halaman **Profil Terpadu** (sinkron dengan tab `Profil`). |
| **Struktur Navigasi Utama** | Dual navigasi tumpang tindih: 5 tab Bottom Nav + 7 menu Side Drawer (4 menu terduplikasi). | **Single Source of Truth:** 5 tab Bottom Nav (`Beranda`, `Tulis`, `Statistik`, `Koleksi`, `Profil`) memiliki tanggung jawab eksklusif tanpa duplikasi. |
| **Halaman Profil** | Terpisah dari menu drawer; preferensi alat dapur belum terintegrasi langsung. | **Profil Terpadu:** Menyajikan avatar, statistik ringkas (`Resep 4 · Dilihat 10 · Dimasak 100`), pintasan `Alat dapur saya` (terhubung ke filter pencarian), `Edit profil`, `Pengaturan`, `Bantuan`, dan `Keluar`. |
| **Dampak Pengujian Ulang (T5)** | TCR langsung 67%, waktu 29 detik, SEQ `4,7 / 7`. | **TCR 100% (4/4), waktu turun ke 9 detik (-69%), SEQ naik menjadi `6,8 / 7`.** |

*(Perbaikan minor tambahan yang ikut diterapkan di Hi-Fi: memperbaiki judul header layar Dikte Suara menjadi `< Dikte Suara` dan melengkapi layar `Selesai Masak` dengan badge selebrasi + estimasi penghematan biaya).*

---

## 3. Daftar Lengkap Layar Mobile (`390 × 844 px`) untuk FigCraft

Seluruh layar dirancang pada frame mobile **`390 × 844 px`** (**tanpa** Status Bar jam/baterai, **tanpa** Home Indicator garis abu di bawah, dan **tanpa** teks label ganda di luar frame agar siap masuk ke *device mockup frame* iPhone), dikelompokkan berdasarkan 7 alur wireflow di `refs/`, ditambah 2 papan dokumentasi visual untuk presentasi *case study*.

### A. Papan Sistem Desain & Iterasi (Presentation Boards)
| Kode | Nama Papan | Ukuran Kanvas | Konten Utama |
| :---: | :--- | :---: | :--- |
| `B-01` | **Logo & UI Kit Masak'O** | `2520 × 1396 px` | Variasi logo Merah Berry, skala warna 100–900 (Primary Merah Berry `#D9385A`, Neutral `#FFFFFF`–`#212529`, Secondary Hijau Herbal `#69DB7C`/`#37B24D`, Accent Oranye Hangat `#FD7E14` & Merah Cabai `#E03131`), spesimen tipografi Roboto Slab + Plus Jakarta Sans, 12 ikon garis tipis, dan komponen inti. |
| `B-02` | **Before vs After — Penyederhanaan Navigasi** | `1200 × 920 px` | Perbandingan visual berdampingan antara pola lama (Avatar → Side Drawer duplikat) vs pola baru (Avatar → Profil Terpadu + Bottom Nav 5 tab) lengkap dengan anotasi metrik UT. |

### B. 21 Layar Mobile Aplikasi Masak'O (`390 × 844 px`)

| Kode | Nama Layar | Alur Wireflow | Elemen Kunci yang Digambar |
| :---: | :--- | :---: | :--- |
| `S-01` | **Welcome / Onboarding** | Alur 1 | Foto makanan rumahan *full-bleed*, gradasi gelap halus, logo & tagline *"Mari memasak hemat!"* (Roboto Slab), tombol pill `Masuk` (Merah Berry) & `Daftar` (outline). |
| `S-02` | **Masuk (Login)** | Alur 1 | Header editorial *"Mari memasak hemat!"*, input Email (`bangkitscl@email.com`) & Kata Sandi, tautan `Lupa kata sandi?`, tombol pill Merah Berry `Masuk`, tombol sosial Google & Facebook, tautan `Belum punya akun? Daftar`. |
| `S-03` | **Daftar (Register)** | Alur 1 | Form Nama Lengkap, Email, Kata Sandi, Konfirmasi Kata Sandi, checkbox `Saya bersedia menerima update`, tombol pill `Daftar`, opsi daftar via Google/Facebook. |
| `S-04` | **Verifikasi OTP** | Alur 1 | Header `Verifikasi`, keterangan `Dikirim ke ban•••@gmail.com`, 4 kotak input OTP (fokus Merah Berry), tombol pill `Lanjutkan`, tautan `Belum menerima kode? Kirim ulang`. |
| `S-05` | **Verifikasi Selesai** | Alur 1 | Layar bersih, lingkaran sukses Hijau Herbal dengan ikon centang besar, judul `Verifikasi Selesai`, subteks pengalihan otomatis ke Beranda. |
| `S-06` | **Beranda Hemat** | Alur 1, 2, 3, 4, 6, 7 | Sapaan `Halo, Bangkitscl` + Avatar (→ Profil), *search bar* `Cari resep atau bahan`, chip cepat (`Populer`, `Terbaru`, `Alat saya`, `Urutkan`), seksi **Resep Populer** (`Nasi Goreng Telur — Rp 6.000/porsi`, `Ayam Kecap Rumahan — Rp 9.000/porsi`), seksi **Resep Terbaru** (`Tumis Kangkung — Rp 3.000/porsi`), Floating Frosted Bottom Nav 5 tab aktif di `Beranda`. |
| `S-07` | **Cari Resep — Input & Saran** | Alur 2 | *Search bar* aktif (`telur, nasi`), chip `Pencarian terakhir`, chip `Bahan sering dicari` (telur, tahu, tempe, kangkung, ayam), tata letak siap ketik. |
| `S-08` | **Cari Resep — Filter Alat Cepat** | Alur 2 | *Search bar* terisi, baris chip `Alat yang saya punya` (`Rice Cooker` aktif, `Wajan`, `Oven`), baris `Urutkan hasil` (`Waktu masak`, `Biaya`, `Kecocokan`), tombol ikon filter, daftar pratinjau hasil (`Nasi Goreng Telur`, `Telur Dadar Kecap`). |
| `S-09` | **Bottom Sheet Filter Lanjutan** | Alur 2 | Latar hasil pencarian terburamkan (*dark frosted backdrop blur*) + lembar bawah `radius 30px`: slider `Biaya per porsi` (`Rp 10.000`), chip `Waktu masak` (`<15m`, `15–30m`, `>30m`), chip `Alat yang saya punya`, chip `Urutkan hasil`, tombol CTA Merah Berry `Selesai`. |
| `S-10` | **Hasil Pencarian Terfilter** | Alur 2 | *Search bar* + ikon filter ber-badge, chip filter aktif (`Rice Cooker ×`, `< Rp 10.000 ×`), teks `5 resep ditemukan`, 5 kartu hasil resep lengkap dengan foto, rating bintang Oranye Hangat, waktu masak, dan badge biaya Hijau Herbal. |
| `S-11` | **Detail Resep** | Alur 2, 3, 4, 5b | Foto hero *full-bleed* + tombol back/simpan/bagikan *frosted glass*, lembar konten putih: judul `Ayam Kecap Rumahan` (Roboto Slab), chip `Cocok untuk 1 orang` & `Cocok untuk acara`, **Pengatur Porsi** (`1`, `5`, `20`, `50`, input `35`, aktif Merah Berry), kartu **Perkiraan Biaya Masak** (Total & per porsi Hijau Herbal), **Daftar Bahan** ber-checkbox + badge **Saran pengganti**, kotak `Tips`, blok `Ulasan ★ 4,5 (28)` + tombol `Lihat ulasan`, sticky CTA Merah Berry `Mulai Masak`. |
| `S-12` | **Mode Memasak (Teks Besar & Suara)** | Alur 4 | Header `× Mode Masak`, label `Tumis Kangkung • 20 porsi`, toggle ukuran teks (`Normal`/`Besar`), *segmented progress bar* Merah Berry (langkah 3/6), instruksi besar Roboto Slab (`Tuang santan sedikit demi sedikit`), chip takaran aktif (`Santan 2 liter`, `Garam 2 sdm`), kotak catatan porsi besar (Oranye Hangat tint), kartu audio `Sedang dibacakan` dengan *waveform* Merah Berry, indikator `Layar tetap menyala`, footer besar `Kembali`, `Jeda Suara`, `Lanjut`. |
| `S-13` | **Selesai Masak** | Alur 5 | Layar selebrasi editorial: lencana centang/kuliner, judul `Masakan Selesai!`, kartu ringkas resep & estimasi penghematan (`Hemat ± Rp 18.000 dibanding beli di luar`), tombol primer `Beri ulasan`, tombol sekunder `Kembali ke Beranda`. |
| `S-14` | **Ulasan & Komentar** | Alur 5b | Header `< Ulasan & Komentar`, kartu rating agregat `4,5 ★★★★★ · 28 ulasan` (Oranye Hangat), chip filter ulasan (`Semua`, `Dengan foto`, `Bintang 5`), daftar ulasan (`Rahmat S.`, `Dila A.`, `Bangkitscl`) lengkap dengan tag rasa, thumbnail foto *recook*, tombol `Membantu` & `Balas`, sticky CTA Merah Berry `Beri ulasan`. |
| `S-15` | **Beri Ulasan (Foto & Tag Cepat)** | Alur 5 & 5b | Kartu ringkas resep (`Tumis Kangkung — Rp 3.000/porsi`), prompt `Bagaimana hasil masakanmu?`, pemilih 5 bintang Oranye Hangat, chip tag cepat (`Pas rasanya`, `Agak asin`, `Kurang pedas`, `Praktis & cepat`), textarea komentar, grid unggah `Foto hasil masakan` (2 pratinjau + kotak dashed `+ Tambah`), tombol CTA Merah Berry `Kirim ulasan`. |
| `S-16` | **Tulis Resep — Tahap 1: Bahan & Biaya** | Alur 6 | Header `< Tulis Resep`, progress 3 tahap (aktif tahap 1), judul `Bahan-Bahan`, daftar bahan tervalidasi (`✓ Kangkung - 2 ikat`, `✓ Bawang Putih - 3 siung`), kartu highlight validasi Merah Cabai (`Garam — Belum lengkap`, input `Takaran * [1] sdt`, pill satuan `sdt · sdm · siung · butir · gram`, input `Saran pengganti` & kategori `Bumbu`), tombol `Tambah Bahan +`, input `Perkiraan Biaya`, tombol `Lanjut Langkah`. |
| `S-17` | **Tulis Resep — Tahap 2: Langkah & Foto** | Alur 6 | Header `< Tulis Resep`, progress tahap 2, judul `Langkah: Tumis Kangkung`, strip unggah foto (`4 foto diunggah` + `Tambah`), daftar kartu `Langkah 1`, `Langkah 2`, `Langkah 3` (dengan thumbnail), baris tombol `+ Langkah` & tombol aksen `Rekam Suara` (ikon mikrofon), tombol CTA `Terbitkan Resep`. |
| `S-18` | **Mode Dikte Suara** | Alur 6 | Header `< Dikte Suara`, tombol lingkaran besar **MIC** Merah Berry dengan cincin rekaman aktif, teks `Bicara — Ucapkan bahan dan langkah`, kotak `Hasil tulisan otomatis`, kartu `Takaran bahan (wajib)` (`✓ Kecap Manis (3 sdm)` vs `! Garam [Angka][Satuan]` + chip satuan `sdm · gelas · gram · sdt · ml`), strip `Foto langkah berurutan`, tombol CTA `Terbitkan resep`. |
| `S-19` | **Statistik Penulis** | Alur 6 | Header `Statistik Penulis`, pemilih resep (`Resep: Ayam Kecap Rumahan`), banner dampak Hijau Herbal (`Sudah dipakai 10 orang`), 3 kartu metrik (`Dilihat 10`, `Disimpan 5`, `Dimasak 100`), kartu grafik batang mingguan, galeri `Foto makanan` recook, kartu `Lencana Penulis` (Oranye Hangat), tombol `Lihat semua komentar`, Bottom Nav aktif di `Statistik`. |
| `S-20` | **Koleksi Saya (Tersimpan & Resep Saya)** | Alur 3 & 7 | Header `Koleksi Saya` (tanpa ikon Search), 2 sub-tab pill (`Tersimpan` & `Resep saya`, aktif Merah Berry), scroll vertikal daftar kartu resep hemat & daftar resep buatan `Bangkitscl`, Floating Frosted Bottom Nav *fixed* aktif di `Koleksi`. |
| `S-21` | **Profil Pengguna & Penulis (+ Sub-Halaman)** | Alur 7 (After) | Avatar maskot koki netral + nama (`Bangkitscl` `@bangkitscl`), bio penulis, lencana Koki Hemat, pengikut & statistik akun, pintasan Statistik Penulis, serta 5 menu aktif (`Riwayat Memasak`, `Notifikasi`, `Edit Profil`, `Pengaturan`, `Keluar`), Floating Bottom Nav *fixed* aktif di `Profil`. |

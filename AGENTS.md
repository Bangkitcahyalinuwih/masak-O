# Aturan Wajib Proyek — Masak'O UI/UX Case Study

Patuhi aturan berikut pada setiap sesi pengerjaan di repositori ini:

1. **Baca Spesifikasi Dulu:** Selalu baca `spec-case-study.md` sebelum merancang layar, mengedit aset, atau menulis kode apa pun.
2. **Bahasa Indonesia & Akun Utama (Netral):** Gunakan Bahasa Indonesia yang alami dan siap presentasi. Nama akun utama adalah **`Bangkitscl`** (`@bangkitscl`, `Halo, Bangkitscl`) dengan **avatar maskot koki netral (all-gender)** — bukan foto bergender tertentu.
3. **Atmosfer Editorial & Fotografi:** Mengacu penuh pada `refs/ref-style-1.jpeg` dan `refs/ref-style-2.jpeg`: fotografi makanan *full-bleed*, *gradient scrim* halus, ikon garis tipis `1.5px`, serta *bottom sheet* putih (`#FFFFFF`) bersudut membulat besar (`28–32px`).
4. **Efek Blur & Frosted Glass:** Terapkan `Background blur` asli (`16–24px`), fill semi-transparan (`15–25%` putih atau `45–60%` `#212529`), dan *hairline stroke* `1px` `rgba(255,255,255,0.22)` pada badge foto, tombol overlay, floating Bottom Nav (Fixed), dan dark frosted backdrop modal.
5. **Palet Resmi (Merah Berry + Hijau Herbal) & Tipografi:**
   - Primary Merah Berry `#D9385A` (`P-100 #FCE8EC`–`P-900 #420613`), Secondary Hijau Herbal `#69DB7C` / `#37B24D` / `#2B8A3E` (`S-100 #EBFBEE`–`S-900 #237032`), Accent Oranye Hangat `#FD7E14` & Merah Cabai `#E03131`, Neutral `#FFFFFF`–`#212529`.
   - **Roboto Slab** (Bold `700` Heading/Judul Resep & SemiBold `600` Subheading); **Plus Jakarta Sans** (Regular/Medium/Bold) untuk harga, takaran, tombol, dan teks UI.
6. **Aturan Frame FigCraft & Audit Web:** Kanvas `390×844 px`, jarak `80 px`, **top safe-area `56 px`** untuk Dynamic Island iPhone, vertical scroll + Fixed Floating Nav untuk layar panjang. **TANPA** label teks `Label S-xx` terpisah, **TANPA** Status Bar (`9:41`/baterai), dan **TANPA** Home Indicator. Wajib audit website dengan `unslop-anything` sebelum deploy.

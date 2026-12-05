# Stagy — Generator Proposal

Isi form → 17 slide base deck proposal Stagy langsung terisi → Download PDF (16:9, 1 halaman per slide).

Preact + TypeScript + Vite. Bundle awal ±17 KB gzip; html2canvas + jsPDF baru dimuat saat tombol Download diklik.

## Jalankan

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # tes hitungan harga (vitest)
npm run build      # hasil statis di dist/, bisa dibuka dari subfolder mana pun (base './')
```

## Struktur

```
src/
  config/pricing.ts     ← harga paket, tamu tambahan, tarif kota, add-on, kontak. UBAH HARGA DI SINI.
  lib/calc.ts           ← semua hitungan estimasi (pure function) + calc.test.ts
  lib/pdf.ts            ← render slide → PDF, simpan file (artifact claude.ai / browser biasa)
  lib/storage.ts        ← isi form diingat di localStorage
  slides/               ← 17 slide sebagai komponen (intro, features, commercial)
  slides/index.tsx      ← urutan slide + slide aktif + konteks (nama klien, nomor halaman)
  components/           ← form, ringkasan, daftar slide, preview
  styles/deck.css       ← CSS base deck (di-scope ke .deck)
  styles/deck-render.css← font Horizon + penyesuaian agar aman untuk html2canvas
  styles/app.css        ← tampilan generator
```

## Aturan hitungan

- Paket sudah termasuk 200 tamu. Tamu tambahan = total − 200 × tarif per paket.
- Acara lebih dari 1 hari: hari berikutnya 25% harga paket per hari.
- Perjalanan tim luar kota (2 orang): flat kota + Rp700.000 × (hari − 1).
  Jakarta/Cibubur/Bandung Rp4,7 jt, Yogyakarta Rp3,4 jt (gambaran), kota lain isi manual.
- Jumlah tamu kosong → slide Estimasi disembunyikan, pakai slide Panduan paket.
- Mode EO → cover & penutup jadi "acara klien [Nama EO]".

Tes di `src/lib/calc.test.ts` mengunci angka deck yang sudah dikirim (My Pro, Mall Ciputra Cibubur, contoh 5 hari).

## Adjust harga

Edit `src/config/pricing.ts`: `TIERS[].price` untuk harga dasar, `TIERS[].extra` untuk tarif tamu tambahan, `QUOTA` untuk tamu termasuk, dan `NEXT_DAY_RATE` untuk persentase hari berikutnya. Kartu paket, estimasi, ringkasan, serta PDF mengambil nilai dari konfigurasi yang sama. Tes contoh harga perlu disesuaikan saat tarif resmi berubah.

Jumlah tamu boleh kosong jika belum diketahui. Tamu dan hari harus bilangan bulat positif; biaya flat manual harus rupiah bulat minimal nol. Desimal, notasi eksponen, dan angka yang terlalu besar ditolak. Input tidak valid menghalangi penyalinan ringkasan dan export. Pilih minimal satu slide untuk membuat PDF.

Tes juga mencakup pemulihan localStorage yang rusak/salah tipe dan penolakan export kosong. Dependency jsPDF diperbarui ke 4.2.1; setelah instalasi dependency, jalankan `npm test` dan `npm run build`, lalu periksa export di browser.

## Catatan

- Slide disalin dari base deck (artifact "Stagy — Proposal Registrasi & Check-in Event", 5 Des 2026). Kalau base deck berubah, ubah komponen di `src/slides/` juga.
- PDF berupa gambar per slide (html2canvas), teks tidak bisa diblok.
- Screenshot dipakai sebagai `background-image` karena html2canvas belum mendukung `object-fit`.
# stagy-deckgen-preact

/**
 * Harga & aturan Stagy (per Des 2026).
 * Sumber: stagy.id/harga + patokan internal di project "Stagy" (proposal-decks.md).
 * Ubah angka di file ini saja; semua slide & hitungan ikut.
 */

export type TierKey = 'basic' | 'pro' | 'ent';

export interface Tier {
  key: TierKey;
  name: string;
  /** Cara check-in, huruf kecil (dipakai di tabel estimasi). */
  how: string;
  /** Harga paket, sudah termasuk QUOTA tamu. */
  price: number;
  /** Harga per tamu di atas QUOTA. */
  extra: number;
}

export const TIERS: readonly Tier[] = [
  { key: 'basic', name: 'Basic', how: 'scan QR', price: 4_000_000, extra: 2_500 },
  { key: 'pro', name: 'Professional', how: 'tap ID card', price: 8_500_000, extra: 17_500 },
  { key: 'ent', name: 'Enterprise', how: 'gate otomatis', price: 12_000_000, extra: 27_500 },
];

/** Tamu yang sudah termasuk di tiap paket. */
export const QUOTA = 200;

/** Hari acara berikutnya = 25% harga paket per hari. */
export const NEXT_DAY_RATE = 0.25;

/** Tambahan biaya perjalanan per hari acara berikutnya (hotel + transport lokal + buffer). */
export const TRAVEL_PER_DAY = 700_000;

export type CityKey = 'na' | 'sby' | 'jkt' | 'cbb' | 'bdg' | 'jog' | 'lain';

export interface City {
  key: CityKey;
  /** Label di dropdown form. */
  option: string;
  /** Nama kota di slide (kosong = tidak disebut). */
  label: string;
  /** Biaya perjalanan flat untuk acara 1 hari, 2 orang tim. null = tidak ada / diisi manual. */
  flat: number | null;
  /** Peringatan internal di form (tidak masuk deck). */
  warn?: string;
}

export const CITIES: readonly City[] = [
  { key: 'na', option: 'Belum diketahui', label: '', flat: null },
  { key: 'sby', option: 'Surabaya (tanpa biaya perjalanan)', label: 'Surabaya', flat: null },
  { key: 'jkt', option: 'Jakarta', label: 'Jakarta', flat: 4_700_000 },
  { key: 'cbb', option: 'Cibubur (tarif Jakarta)', label: 'Cibubur', flat: 4_700_000 },
  { key: 'bdg', option: 'Bandung', label: 'Bandung', flat: 4_700_000 },
  {
    key: 'jog', option: 'Yogyakarta', label: 'Yogyakarta', flat: 3_400_000,
    warn: 'Tarif Yogyakarta masih gambaran (kereta patokan Rp400rb). Cek harga tiket aktual sebelum kirim.',
  },
  { key: 'lain', option: 'Kota lain (isi manual)', label: '', flat: null },
];

export const ADDONS: readonly (readonly [string, string])[] = [
  ['Tamu tambahan (undangan WhatsApp)', 'Rp2.500 / tamu'],
  ['QR scanner tambahan', 'Rp100.000 / unit'],
  ['ID card tap + lanyard', 'Rp15.000 / tamu'],
  ['Laptop titik check-in', 'Rp150.000 / unit'],
  ['ID card gate + lanyard + hardcase', 'Rp25.000 / tamu'],
  ['Alat tap kartu (gate otomatis)', 'Rp200.000 / unit'],
  ['Alat tap kartu', 'Rp100.000 / unit'],
  ['Gate otomatis tambahan', 'Rp1.000.000 / unit'],
  ['Cetak sertifikat (Art Carton 260 gsm)', 'Rp8.000 / lembar'],
  ['Tim on-site tambahan', 'Rp500.000 / tim'],
  ['Door prize (untuk Basic)', 'Rp700.000 / event'],
];

export const CONTACT = {
  name: 'Bayu Yuhartono',
  waDisplay: '+62 812-8885-5773',
  waLink: 'https://wa.me/6281288855773',
  email: 'hello@stagy.id',
  site: 'stagy.id',
} as const;

import type { CityKey, Tier, TierKey } from '../config/pricing';

export const SLIDE_IDS = [
  'cover', 'tantangan', 'solusi', 'alur', 'alurlengkap',
  'sebelum', 'venue', 'longrange', 'momen', 'laporan',
  'usulan', 'paket', 'estimasi', 'addon', 'timeline', 'ketentuan', 'penutup',
] as const;
export type SlideId = typeof SLIDE_IDS[number];

/** Isi form. Angka disimpan sebagai string supaya input bisa dikosongkan. */
export interface FormState {
  klien: string;
  eo: boolean;
  pic: string;
  pt: string;
  /** YYYY-MM-DD */
  tgl: string;
  tamu: string;
  hari: string;
  kota: CityKey;
  kotaNama: string;
  kotaFlat: string;
  pick: TierKey;
  off: SlideId[];
}

export interface TierRow extends Tier {
  /** Biaya tamu tambahan. */
  ex: number;
  /** Biaya hari berikutnya (25% × harga paket × hari−1). */
  dayAdd: number;
  travel: number;
  total: number;
}

export interface Calc {
  errors: string[];
  known: boolean;
  tamu: number | null;
  days: number;
  extraN: number;
  /** Nama kota di slide. */
  city: string;
  /** Flat perjalanan 1 hari, null kalau tidak ada. */
  flat: number | null;
  /** Total perjalanan untuk semua hari. */
  travel: number;
  /** Ada biaya perjalanan luar kota. */
  out: boolean;
  rows: TierRow[];
}

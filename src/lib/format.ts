const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

/** 1500000 → "Rp1.500.000" */
export const rp = (n: number): string => 'Rp' + Math.round(n).toLocaleString('id-ID');

export const num = (n: number): string => n.toLocaleString('id-ID');

/** Label kartu harga yang tetap presisi sampai rupiah. */
export const priceLabel = (n: number): string => n >= 1_000_000
  ? `Rp${(n / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 6 })} juta`
  : rp(n);

/** Tanggal lokal hari ini sebagai YYYY-MM-DD (bukan toISOString, yang UTC). */
export function todayISO(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** "2026-12-05" → "5 Desember 2026" */
export function tglID(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return '[DD Bulan 2026]';
  return `${Number(m[3])} ${BULAN[Number(m[2]) - 1]} ${m[1]}`;
}

/** Nama file aman untuk desktop app: huruf, angka, spasi, . _ - */
export function safeName(s: string, fallback = 'Klien'): string {
  return s.replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim() || fallback;
}

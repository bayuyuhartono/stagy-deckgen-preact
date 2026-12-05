import { CITIES, NEXT_DAY_RATE, QUOTA, TIERS, TRAVEL_PER_DAY } from '../config/pricing';
import type { Calc, FormState } from './types';
import { wholeNumber } from './numbers';

/** Semua hitungan estimasi dari isi form. Pure function, dites di calc.test.ts. */
export function calc(st: FormState): Calc {
  const errors: string[] = [];
  const tamuRaw = wholeNumber(st.tamu);
  if (st.tamu.trim() && (tamuRaw === null || tamuRaw < 1)) {
    errors.push('Jumlah tamu harus bilangan bulat minimal 1, atau kosongkan jika belum diketahui.');
  }
  const tamu = tamuRaw !== null && tamuRaw > 0 ? tamuRaw : null;
  const daysRaw = wholeNumber(st.hari);
  if (daysRaw === null || daysRaw < 1) errors.push('Lama acara harus bilangan bulat minimal 1 hari.');
  const days = daysRaw !== null && daysRaw > 0 ? daysRaw : 1;
  const extraN = tamu !== null ? Math.max(0, tamu - QUOTA) : 0;

  const c = CITIES.find(x => x.key === st.kota) ?? CITIES[0];
  let city = c.label;
  let flat = c.flat;
  if (st.kota === 'lain') {
    city = st.kotaNama.trim();
    const f = wholeNumber(st.kotaFlat);
    if (st.kotaFlat.trim() && f === null) errors.push('Biaya flat harus berupa rupiah bulat minimal 0.');
    flat = f !== null && f > 0 ? f : null;
  }
  const travel = flat ? flat + TRAVEL_PER_DAY * (days - 1) : 0;

  const rows = TIERS.map(t => {
    const ex = extraN * t.extra;
    const dayAdd = t.price * NEXT_DAY_RATE * (days - 1);
    return { ...t, ex, dayAdd, travel, total: t.price + ex + dayAdd + travel };
  });

  if (rows.some(r => !Number.isFinite(r.total) || r.total > Number.MAX_SAFE_INTEGER)) {
    errors.push('Angka terlalu besar untuk menghitung estimasi dengan aman. Kurangi jumlah tamu, hari, atau biaya flat.');
  }
  return { errors, known: tamu !== null && errors.length === 0, tamu, days, extraN, city, flat, travel, out: travel > 0, rows };
}

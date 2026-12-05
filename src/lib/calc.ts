import { CITIES, NEXT_DAY_RATE, QUOTA, TIERS, TRAVEL_PER_DAY } from '../config/pricing';
import type { Calc, FormState } from './types';

const toInt = (s: string): number | null => {
  const n = parseInt(s, 10);
  return Number.isFinite(n) ? n : null;
};

/** Semua hitungan estimasi dari isi form. Pure function, dites di calc.test.ts. */
export function calc(st: FormState): Calc {
  const tamuRaw = toInt(st.tamu);
  const known = tamuRaw !== null && tamuRaw > 0;
  const tamu = known ? tamuRaw : null;
  const days = Math.max(1, toInt(st.hari) ?? 1);
  const extraN = tamu !== null ? Math.max(0, tamu - QUOTA) : 0;

  const c = CITIES.find(x => x.key === st.kota) ?? CITIES[0];
  let city = c.label;
  let flat = c.flat;
  if (st.kota === 'lain') {
    city = st.kotaNama.trim();
    const f = toInt(st.kotaFlat);
    flat = f && f > 0 ? f : null;
  }
  const travel = flat ? flat + TRAVEL_PER_DAY * (days - 1) : 0;

  const rows = TIERS.map(t => {
    const ex = extraN * t.extra;
    const dayAdd = t.price * NEXT_DAY_RATE * (days - 1);
    return { ...t, ex, dayAdd, travel, total: t.price + ex + dayAdd + travel };
  });

  return { known, tamu, days, extraN, city, flat, travel, out: travel > 0, rows };
}

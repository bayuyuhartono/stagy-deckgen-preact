import { CITIES, QUOTA, TIERS } from '../config/pricing';
import { SLIDE_IDS, type FormState, type SlideId } from './types';
import { todayISO } from './format';

const KEY = 'stagy-gen-v1';

export const DEFAULT_STATE = (): FormState => ({
  klien: '', eo: false, pic: '', pt: '', tgl: todayISO(),
  tamu: String(QUOTA), hari: '1', kota: 'na', kotaNama: '', kotaFlat: '',
  pick: 'pro', off: [],
});

/** localStorage bisa tidak ada / melempar error (iframe, private mode): selalu aman. */
export function loadState(): FormState {
  const def = DEFAULT_STATE();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return def;
    const s: unknown = JSON.parse(raw);
    if (!s || typeof s !== 'object' || Array.isArray(s)) return def;
    const value = s as Record<string, unknown>;
    const textKeys = ['klien', 'pic', 'pt', 'tamu', 'hari', 'kotaNama', 'kotaFlat'] as const;
    for (const key of textKeys) {
      if (typeof value[key] === 'string') def[key] = value[key];
    }
    if (typeof value.eo === 'boolean') def.eo = value.eo;
    const date = value.tgl;
    if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
      const parsed = new Date(`${date}T00:00:00Z`);
      if (Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date) def.tgl = date;
    }
    def.kota = CITIES.find(c => c.key === value.kota)?.key ?? def.kota;
    def.pick = TIERS.find(t => t.key === value.pick)?.key ?? def.pick;
    if (Array.isArray(value.off)) {
      def.off = [...new Set(value.off.filter((id): id is SlideId =>
        SLIDE_IDS.some(valid => valid === id),
      ))];
    }
    return def;
  } catch {
    return def;
  }
}

export function saveState(st: FormState): void {
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* abaikan */ }
}

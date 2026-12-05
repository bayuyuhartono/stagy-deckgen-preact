import type { FormState } from './types';
import { todayISO } from './format';

const KEY = 'stagy-gen-v1';

export const DEFAULT_STATE = (): FormState => ({
  klien: '', eo: false, pic: '', pt: '', tgl: todayISO(),
  tamu: '200', hari: '1', kota: 'na', kotaNama: '', kotaFlat: '',
  pick: 'pro', off: [],
});

/** localStorage bisa tidak ada / melempar error (iframe, private mode): selalu aman. */
export function loadState(): FormState {
  const def = DEFAULT_STATE();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return def;
    const s = JSON.parse(raw) as Partial<FormState>;
    return { ...def, ...s, tgl: s.tgl || def.tgl, off: Array.isArray(s.off) ? s.off : [] };
  } catch {
    return def;
  }
}

export function saveState(st: FormState): void {
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* abaikan */ }
}

import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_STATE, loadState, saveState } from './storage';

afterEach(() => vi.unstubAllGlobals());

function stored(value: unknown) {
  vi.stubGlobal('localStorage', { getItem: () => JSON.stringify(value) });
  return loadState();
}

describe('form storage', () => {
  it.each([null, [], 42, 'text'])('mengabaikan root JSON yang bukan objek: %j', value => {
    expect(stored(value)).toEqual(DEFAULT_STATE());
  });

  it('memulihkan field salah tipe dan membuang pilihan slide tidak dikenal', () => {
    const result = stored({ klien: null, pic: {}, pt: [], tamu: 500, hari: null, eo: 'false',
      kota: 'unknown', pick: 'unknown', tgl: '2026-02-30', off: ['cover', null, {}, 'cover', 'unknown'] });
    expect(result).toEqual({ ...DEFAULT_STATE(), off: ['cover'] });
  });

  it('mempertahankan isian yang valid', () => {
    const state = { ...DEFAULT_STATE(), klien: 'Acme', eo: true, tamu: '', tgl: '2024-02-29',
      kota: 'lain' as const, kotaNama: 'Malang', kotaFlat: '1234567', off: ['cover' as const] };
    expect(stored(state)).toEqual(state);
  });

  it('aman ketika JSON rusak atau storage tidak tersedia', () => {
    vi.stubGlobal('localStorage', { getItem: () => '{broken' });
    expect(loadState()).toEqual(DEFAULT_STATE());
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('blocked'); },
    });
    expect(loadState()).toEqual(DEFAULT_STATE());
    expect(() => saveState(DEFAULT_STATE())).not.toThrow();
  });
});

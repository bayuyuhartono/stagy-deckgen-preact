import { describe, expect, it } from 'vitest';
import { calc } from './calc';
import { DEFAULT_STATE } from './storage';
import type { FormState } from './types';

const st = (p: Partial<FormState>): FormState => ({ ...DEFAULT_STATE(), ...p });
const totals = (p: Partial<FormState>) => calc(st(p)).rows.map(r => r.total);

describe('calc', () => {
  it('200 tamu, Surabaya, 1 hari = harga paket', () => {
    expect(totals({ tamu: '200', kota: 'sby' })).toEqual([4_000_000, 8_500_000, 12_000_000]);
  });

  it('cocok dengan tabel estimasi cepat (300/500/600 tamu)', () => {
    expect(totals({ tamu: '300' })).toEqual([4_250_000, 10_250_000, 14_750_000]);
    expect(totals({ tamu: '500' })).toEqual([4_750_000, 13_750_000, 20_250_000]);
    expect(totals({ tamu: '600' })).toEqual([5_000_000, 15_500_000, 23_000_000]);
  });

  it('My Pro: 600 tamu Jakarta = 9,7 / 20,2 / 27,7 jt', () => {
    expect(totals({ tamu: '600', kota: 'jkt' })).toEqual([9_700_000, 20_200_000, 27_700_000]);
  });

  it('Mall Ciputra Cibubur: 200 tamu = 8,7 / 13,2 / 16,7 jt', () => {
    expect(totals({ tamu: '200', kota: 'cbb' })).toEqual([8_700_000, 13_200_000, 16_700_000]);
  });

  it('contoh multi-hari: Cibubur, Professional, 200 tamu, 5 hari = 24,5 jt', () => {
    const c = calc(st({ tamu: '200', kota: 'cbb', hari: '5' }));
    expect(c.travel).toBe(7_500_000);
    expect(c.rows[1].total).toBe(24_500_000);
  });

  it('tamu di bawah 200 tetap harga paket, tamu kosong = belum diketahui', () => {
    expect(totals({ tamu: '120' })).toEqual([4_000_000, 8_500_000, 12_000_000]);
    expect(calc(st({ tamu: '' })).known).toBe(false);
  });

  it('kota lain memakai flat manual', () => {
    const c = calc(st({ kota: 'lain', kotaNama: 'Malang', kotaFlat: '2500000', hari: '2' }));
    expect(c.city).toBe('Malang');
    expect(c.travel).toBe(3_200_000);
    expect(calc(st({ kota: 'lain', kotaFlat: '' })).out).toBe(false);
  });

  it.each(['1e3', '1.5', '-1', '0', 'abc', '9007199254740992'])('menolak jumlah tamu tidak valid: %s', tamu => {
    const c = calc(st({ tamu }));
    expect(c.errors.length).toBeGreaterThan(0);
    expect(c.known).toBe(false);
  });

  it.each(['', '0', '-2', '2.5', '1e2'])('menolak lama acara tidak valid: %s', hari => {
    expect(calc(st({ hari })).errors.length).toBeGreaterThan(0);
  });

  it.each(['-1', '1000.5', '1e6', 'abc'])('menolak flat manual tidak valid: %s', kotaFlat => {
    expect(calc(st({ kota: 'lain', kotaFlat })).errors.length).toBeGreaterThan(0);
  });

  it('menerima rupiah bulat tanpa kelipatan tertentu, termasuk nol', () => {
    expect(calc(st({ kota: 'lain', kotaFlat: '1234567' })).travel).toBe(1_234_567);
    expect(calc(st({ kota: 'lain', kotaFlat: '0' })).errors).toEqual([]);
  });

  it('menolak estimasi yang melampaui ketelitian integer', () => {
    expect(calc(st({ tamu: String(Number.MAX_SAFE_INTEGER) })).errors.length).toBeGreaterThan(0);
  });
});

import { expect, it } from 'vitest';
import { buildPdf } from './pdf';

it('menolak PDF tanpa slide sebelum memuat renderer', async () => {
  await expect(buildPdf([], () => {})).rejects.toThrow('Pilih minimal satu slide');
});

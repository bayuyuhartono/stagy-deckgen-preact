import { CITIES, NEXT_DAY_RATE } from '../config/pricing';
import { rp } from '../lib/format';
import type { Calc, FormState } from '../lib/types';

/** Ringkasan internal di form (tidak masuk deck). */
export function Summary({ st, c }: { st: FormState; c: Calc }) {
  const bits: string[] = [];
  if (c.known) bits.push(c.extraN ? `${c.extraN} tamu tambahan` : 'tanpa tamu tambahan');
  if (c.days > 1) bits.push(`${c.days} hari (+${NEXT_DAY_RATE * 100}%/hari)`);
  if (c.travel) bits.push(`perjalanan ${rp(c.travel)}`);

  return (
    <div class="sum" aria-live="polite">
      {c.errors.length > 0 ? <div><span>Perbaiki input acara untuk melihat estimasi.</span></div> : c.known
        ? c.rows.map(r => (
          <div key={r.key} class={r.key === st.pick ? 'pk' : undefined}><span>{r.name}</span><b>{rp(r.total)}</b></div>
        ))
        : <div><span>Jumlah tamu belum diisi</span><b>—</b></div>}
      <small>
        {c.errors.length > 0 ? '' : c.known ? bits.join(' · ') + '. ' : 'Slide Estimasi disembunyikan, pakai Panduan paket. '}
        Belum PPN &amp; add-on.
      </small>
    </div>
  );
}

export function Warnings({ st, c }: { st: FormState; c: Calc }) {
  const w: string[] = [...c.errors];
  const city = CITIES.find(x => x.key === st.kota);
  if (city?.warn) w.push(city.warn);
  if (st.kota === 'lain' && !c.out) w.push('Isi nama kota dan biaya flat 1 hari supaya kolom perjalanan muncul.');
  if (c.days >= 4) w.push('Acara 4+ hari: batas bawah negosiasi 20% per hari kalau klien menawar keras.');
  return <>{w.map(x => <div class="warn" key={x}>{x}</div>)}</>;
}

/** Teks ringkas untuk ditempel di WhatsApp. */
export function summaryText(st: FormState, c: Calc): string {
  const meta = [c.known ? `${c.tamu} tamu` : '', c.days > 1 ? `${c.days} hari` : '', c.city && st.kota !== 'na' ? c.city : '']
    .filter(Boolean).join(', ');
  const lines = [`Estimasi Stagy untuk ${st.klien.trim() || 'klien'}${meta ? ` (${meta})` : ''}`];
  if (c.known) c.rows.forEach(r => lines.push(`• ${r.name}: ${rp(r.total)}`));
  if (c.travel) lines.push(`Sudah termasuk perjalanan tim ${rp(c.travel)}.`);
  lines.push('Belum termasuk PPN & add-on.');
  return lines.join('\n');
}

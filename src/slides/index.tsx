import type { ComponentType } from 'preact';
import type { Calc, FormState, SlideId } from '../lib/types';
import type { DeckCtx } from './context';
import { Alur, AlurLengkap, Cover, Solusi, Tantangan } from './intro';
import { Laporan, LongRange, Momen, Sebelum, Venue } from './features';
import { Addon, Estimasi, Ketentuan, Paket, Penutup, Timeline, Usulan } from './commercial';

export interface SlideDef { id: SlideId; name: string; Component: ComponentType }

/** Urutan = urutan base deck (17 slide). */
export const SLIDES: readonly SlideDef[] = [
  { id: 'cover', name: 'Cover', Component: Cover },
  { id: 'tantangan', name: 'Tantangan', Component: Tantangan },
  { id: 'solusi', name: 'Solusi', Component: Solusi },
  { id: 'alur', name: 'Cara kerja', Component: Alur },
  { id: 'alurlengkap', name: 'Alur lengkap', Component: AlurLengkap },
  { id: 'sebelum', name: 'Sebelum event', Component: Sebelum },
  { id: 'venue', name: 'Di venue', Component: Venue },
  { id: 'longrange', name: 'Check-in long range', Component: LongRange },
  { id: 'momen', name: 'Momen acara', Component: Momen },
  { id: 'laporan', name: 'Sesudah event', Component: Laporan },
  { id: 'usulan', name: 'Panduan paket', Component: Usulan },
  { id: 'paket', name: 'Paket & harga', Component: Paket },
  { id: 'estimasi', name: 'Estimasi biaya', Component: Estimasi },
  { id: 'addon', name: 'Add-on', Component: Addon },
  { id: 'timeline', name: 'Timeline', Component: Timeline },
  { id: 'ketentuan', name: 'Ketentuan', Component: Ketentuan },
  { id: 'penutup', name: 'Penutup', Component: Penutup },
];

/** Slide yang ikut di deck: tidak dimatikan, dan Estimasi hanya kalau jumlah tamu diketahui. */
export function activeSlides(st: FormState, c: Calc): SlideDef[] {
  return SLIDES.filter(s => !st.off.includes(s.id) && !(s.id === 'estimasi' && !c.known));
}

export function makeCtx(st: FormState, c: Calc, order: SlideDef[]): DeckCtx {
  const klien = st.klien.trim() || '[Nama Klien]';
  return {
    st, c, klien,
    pic: st.pic.trim() || '[Nama PIC]',
    pt: st.pt.trim() || st.klien.trim() || '[Nama Perusahaan]',
    evt: st.eo ? 'acara klien' : 'event',
    num: id => String(order.findIndex(s => s.id === id) + 1).padStart(2, '0'),
  };
}

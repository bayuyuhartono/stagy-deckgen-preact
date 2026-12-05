import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import type { Calc, FormState, SlideId } from '../lib/types';

export interface DeckCtx {
  st: FormState;
  c: Calc;
  /** Nama klien (atau placeholder). */
  klien: string;
  pic: string;
  pt: string;
  /** "event" atau "acara klien" (mode EO). */
  evt: string;
  /** Nomor halaman dua digit sesuai urutan slide yang aktif. */
  num: (id: SlideId) => string;
}

export const DeckContext = createContext<DeckCtx | null>(null);

export function useDeck(): DeckCtx {
  const ctx = useContext(DeckContext);
  if (!ctx) throw new Error('useDeck dipakai di luar <DeckContext.Provider>');
  return ctx;
}

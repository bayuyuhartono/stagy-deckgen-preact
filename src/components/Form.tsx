import { CITIES, TIERS, type CityKey, type TierKey } from '../config/pricing';
import type { FormState } from '../lib/types';

interface Props {
  st: FormState;
  set: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
}

type TextKey = 'klien' | 'pic' | 'pt' | 'tgl' | 'tamu' | 'hari' | 'kotaNama' | 'kotaFlat';

export function ClientFields({ st, set }: Props) {
  const text = (k: TextKey) => ({
    id: k,
    value: st[k],
    onInput: (e: Event) => set(k, (e.currentTarget as HTMLInputElement).value),
  });

  return (
    <>
      <h2>Klien</h2>
      <div class="f"><label for="klien">Nama klien</label><input type="text" placeholder="mis. Mall Ciputra Cibubur" {...text('klien')} /></div>
      <label class="chk">
        <input type="checkbox" checked={st.eo} onChange={e => set('eo', e.currentTarget.checked)} />
        Klien EO (tulis "acara klien …")
      </label>
      <div class="row mt">
        <div class="f"><label for="pic">Nama PIC</label><input type="text" placeholder="mis. Dea" {...text('pic')} /></div>
        <div class="f"><label for="pt">Perusahaan</label><input type="text" placeholder="sama dgn klien" {...text('pt')} /></div>
      </div>
      <div class="f"><label for="tgl">Tanggal proposal</label><input type="date" {...text('tgl')} /></div>

      <h2>Acara</h2>
      <div class="row">
        <div class="f"><label for="tamu">Jumlah tamu</label><input type="number" min={1} step={1} inputMode="numeric" placeholder="belum tahu" {...text('tamu')} /></div>
        <div class="f"><label for="hari">Lama acara (hari)</label><input type="number" min={1} step={1} required inputMode="numeric" {...text('hari')} /></div>
      </div>
      <div class="f">
        <label for="kota">Lokasi acara</label>
        <select id="kota" value={st.kota} onChange={e => set('kota', e.currentTarget.value as CityKey)}>
          {CITIES.map(c => <option key={c.key} value={c.key}>{c.option}</option>)}
        </select>
      </div>
      {st.kota === 'lain' && (
        <div class="row">
          <div class="f"><label for="kotaNama">Nama kota</label><input type="text" placeholder="mis. Malang" {...text('kotaNama')} /></div>
          <div class="f"><label for="kotaFlat">Flat 1 hari (Rp)</label><input type="number" min={0} step={1} inputMode="numeric" placeholder="mis. 2500000" {...text('kotaFlat')} /></div>
        </div>
      )}
    </>
  );
}

export function PickField({ st, set }: Props) {
  return (
    <div class="f">
      <span class="lbl">Paket yang disorot</span>
      <div class="seg" role="radiogroup" aria-label="Paket yang disorot">
        {TIERS.map(t => (
          <label key={t.key}>
            <input type="radio" name="pick" value={t.key} checked={st.pick === t.key}
              onChange={e => set('pick', e.currentTarget.value as TierKey)} />
            {t.name}
          </label>
        ))}
      </div>
    </div>
  );
}

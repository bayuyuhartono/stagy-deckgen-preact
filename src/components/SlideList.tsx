import { SLIDES } from '../slides';
import type { Calc, FormState, SlideId } from '../lib/types';

interface Props { st: FormState; c: Calc; toggle: (id: SlideId, on: boolean) => void }

export function SlideList({ st, c, toggle }: Props) {
  return (
    <div class="slides">
      {SLIDES.map((s, i) => {
        const forced = s.id === 'estimasi' && !c.known;
        const on = !st.off.includes(s.id) && !forced;
        return (
          <label key={s.id} class={'chk' + (on ? '' : ' off')}>
            <input type="checkbox" checked={on} disabled={forced} onChange={e => toggle(s.id, e.currentTarget.checked)} />
            <span class="n">{i + 1}</span>
            {s.name}
            {forced && <small class="muted"> ({c.errors.length ? 'perbaiki input acara' : 'isi jumlah tamu'})</small>}
          </label>
        );
      })}
    </div>
  );
}

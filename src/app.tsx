import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import logo from './assets/logo.png';
import { calc } from './lib/calc';
import { safeName } from './lib/format';
import { buildPdf, saveFile } from './lib/pdf';
import { DEFAULT_STATE, loadState, saveState } from './lib/storage';
import type { FormState, SlideId } from './lib/types';
import { activeSlides, makeCtx } from './slides';
import { DeckContext } from './slides/context';
import { ClientFields, PickField } from './components/Form';
import { Preview } from './components/Preview';
import { SlideList } from './components/SlideList';
import { Summary, Warnings, summaryText } from './components/Summary';

export function App() {
  const [st, setSt] = useState<FormState>(loadState);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  /** true selama export: slide dirender ukuran asli di luar layar untuk html2canvas. */
  const [rendering, setRendering] = useState(false);
  const [warnedEmpty, setWarnedEmpty] = useState(false);
  const renderRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const c = useMemo(() => calc(st), [st]);
  const order = useMemo(() => activeSlides(st, c), [st, c]);
  const ctx = useMemo(() => makeCtx(st, c, order), [st, c, order]);

  useEffect(() => saveState(st), [st]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setSt(s => ({ ...s, [key]: value }));
  const toggle = (id: SlideId, on: boolean) =>
    setSt(s => ({ ...s, off: on ? s.off.filter(x => x !== id) : [...s.off, id] }));

  const reset = () => { setSt(DEFAULT_STATE()); setStatus('Form dikosongkan.'); };

  const copy = async () => {
    if (!formRef.current?.reportValidity()) return;
    if (c.errors.length) { setStatus(c.errors.join(' ')); return; }
    try {
      await navigator.clipboard.writeText(summaryText(st, c));
      setStatus('Ringkasan tersalin, tinggal tempel di WhatsApp.');
    } catch {
      setStatus('Browser menolak menyalin. Coba lagi dari tombol.');
    }
  };

  const download = async () => {
    if (busy) return;
    if (!formRef.current?.reportValidity()) return;
    if (c.errors.length) { setStatus(c.errors.join(' ')); return; }
    if (!order.length) { setStatus('Pilih minimal satu slide sebelum Download PDF.'); return; }
    if (!st.klien.trim() && !warnedEmpty) {
      setWarnedEmpty(true);
      setStatus('Nama klien masih kosong. Klik Download PDF sekali lagi kalau memang mau lanjut.');
      return;
    }
    setBusy(true);
    setStatus('Menyiapkan…');
    try {
      setRendering(true);
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const sections = [...(renderRef.current?.querySelectorAll<HTMLElement>(':scope > section') ?? [])];
      const blob = await buildPdf(sections, (d, t) => setStatus(d < t ? `Membuat slide ${d + 1} / ${t}…` : 'Konfirmasi simpan file…'));
      setRendering(false);
      const res = await saveFile(`Stagy - Proposal - ${safeName(st.klien)}.pdf`, blob);
      setStatus(res.ok ? `PDF tersimpan (${sections.length} slide, ${(blob.size / 1048576).toFixed(1)} MB).` : res.message);
    } catch (e) {
      setStatus('Gagal membuat PDF: ' + (e instanceof Error ? e.message : String(e)));
    } finally {
      setRendering(false);
      setBusy(false);
    }
  };

  return (
    <DeckContext.Provider value={ctx}>
      <header class="top">
        <img src={logo} alt="Stagy" />
        <h1>Generator proposal</h1>
        <p>Base deck 17 slide · harga per Des 2026</p>
      </header>

      <div class="wrap">
        <form ref={formRef} class="panel" autocomplete="off" onSubmit={e => e.preventDefault()}>
          <ClientFields st={st} set={set} />
          <Warnings st={st} c={c} />
          <PickField st={st} set={set} />
          <Summary st={st} c={c} />

          <h2>Slide</h2>
          <SlideList st={st} c={c} toggle={toggle} />

          <div class="acts">
            <button type="button" class="go" onClick={download} disabled={busy || !order.length}>Download PDF</button>
            {!order.length && <p role="status">Pilih minimal satu slide untuk membuat PDF.</p>}
            <div class="bar">
              <button type="button" onClick={copy}>Salin ringkasan</button>
              <button type="button" onClick={reset}>Reset</button>
            </div>
            <div class="status" role="status">{status}</div>
          </div>
        </form>

        <Preview order={order} />
      </div>

      {rendering && (
        <div class="render deck" ref={renderRef} aria-hidden="true">
          {order.map(({ id, Component }) => <Component key={id} />)}
        </div>
      )}
    </DeckContext.Provider>
  );
}

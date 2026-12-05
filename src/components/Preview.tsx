import { useLayoutEffect, useRef } from 'preact/hooks';
import type { SlideDef } from '../slides';

/** Slide asli 1920×1080, diskalakan mengikuti lebar kolom preview. */
export function Preview({ order }: { order: SlideDef[] }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const frame = el.querySelector<HTMLElement>('.frame');
      if (frame) el.style.setProperty('--s', String(frame.clientWidth / 1920));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    return () => ro.disconnect();
  }, [order.length]);

  return (
    <main class="prev deck" ref={ref} aria-label="Preview deck">
      {order.map(({ id, name, Component }, i) => (
        <div key={id}>
          <div class="cap"><span>{i + 1} / {order.length} · {name}</span></div>
          <div class="frame"><div class="stage"><Component /></div></div>
        </div>
      ))}
    </main>
  );
}

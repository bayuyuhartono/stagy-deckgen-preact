import type { ComponentChildren } from 'preact';
import type { SlideId } from '../lib/types';
import { useDeck } from './context';

export function Foot({ id }: { id: SlideId }) {
  const { klien, num } = useDeck();
  return (
    <p class="foot">
      <span>Stagy · Proposal untuk {klien}</span>
      <span>{num(id)}</span>
    </p>
  );
}

export function Card({ n, title, children }: { n: string; title: string; children: ComponentChildren }) {
  return (
    <div class="card">
      <p class="num">{n}</p>
      <h3>{title}</h3>
      <p class="body">{children}</p>
    </div>
  );
}

/** Screenshot sebagai background-image: html2canvas belum mendukung object-fit. */
export function Shot({ src, alt }: { src: string; alt: string }) {
  return <div class="shot" role="img" aria-label={alt} style={{ backgroundImage: `url(${src})` }} />;
}

interface FeatProps {
  id: SlideId;
  mint?: boolean;
  eyebrow: string;
  title: string;
  items: string[];
  shot: string;
  alt: string;
}

export function FeatSlide({ id, mint, eyebrow, title, items, shot, alt }: FeatProps) {
  return (
    <section id={id} class={mint ? 'mint' : undefined}>
      <p class="eyebrow">{eyebrow}</p>
      <div class="feat">
        <div class="feat-text">
          <h2>{title}</h2>
          <ul class="checks">{items.map(i => <li key={i}>{i}</li>)}</ul>
        </div>
        <Shot src={shot} alt={alt} />
      </div>
      <Foot id={id} />
    </section>
  );
}

import logo from '../assets/logo.png';
import { ADDONS, CONTACT, NEXT_DAY_RATE, QUOTA, TIERS, TRAVEL_PER_DAY, type TierKey } from '../config/pricing';
import { num, priceLabel, rp } from '../lib/format';
import { useDeck } from './context';
import { Card, Foot } from './parts';

export function Usulan() {
  const { st } = useDeck();
  return (
    <section id="usulan">
      <p class="eyebrow">Panduan paket</p>
      <h2>Paket mana yang cocok untuk {st.eo ? <>acara <span class="hl">klien Anda</span></> : <span class="hl">acara Anda</span>}?</h2>
      <table class="scope">
        <tbody>
          <tr><th>Kebutuhan acara</th><th>Paket</th></tr>
          <tr><td>Check-in scan QR, alur sederhana</td><td><b>Basic</b> · seminar, gathering, workshop</td></tr>
          <tr><td>Tamu tap ID card + lanyard, ada door prize</td><td><b>Professional</b> · corporate event, gala dinner</td></tr>
          <tr><td>Tamu lewat gate otomatis tanpa berhenti</td><td><b>Enterprise</b> · acara VIP, arus tamu padat</td></tr>
          <tr><td>Skala besar, multi-hari, multi-lokasi, atau integrasi khusus</td><td><b>Custom</b> · penawaran disesuaikan</td></tr>
        </tbody>
      </table>
      <p class="note">Paket Basic sampai Enterprise sudah termasuk {QUOTA} tamu, undangan WhatsApp, perangkat check-in, dan tim on-site.</p>
      <Foot id="usulan" />
    </section>
  );
}

const PLAN_FEATURES: Record<TierKey, string[]> = {
  basic: ['Sistem registrasi, QR & dashboard', `Undangan WhatsApp ${QUOTA} tamu`, '2 QR scanner + tim on-site', 'Sertifikat PDF & laporan Excel'],
  pro: ['Semua fitur Basic', 'ID card + lanyard tiap tamu', '3 alat tap kartu', 'Door prize di layar besar'],
  ent: ['Semua fitur Professional', 'Reader gate otomatis, tamu lewat tanpa berhenti', 'ID card gate + lanyard + hardcase'],
};

const PLANS = [
  ...TIERS.map(t => ({ name: t.name, price: priceLabel(t.price), tag: `${QUOTA} tamu · ${t.how}`, pop: t.key === 'pro', items: PLAN_FEATURES[t.key] })),
  { name: 'Custom', price: 'Konsultasi', tag: 'Event besar / kebutuhan khusus', pop: false, items: ['Tamu & titik check-in sesuai kebutuhan', 'Multi-hari atau multi-lokasi', 'Integrasi & fitur khusus'] },
];

export function Paket() {
  return (
    <section id="paket">
      <p class="eyebrow">Paket &amp; harga</p>
      <h2>Harga jelas per event.</h2>
      <div class="plans">
        {PLANS.map(p => (
          <div class={'plan' + (p.pop ? ' pop' : '')} key={p.name}>
            {p.pop && <p class="badge">Paling populer</p>}
            <p class="pname">{p.name}</p>
            <p class="price">{p.price}</p>
            <p class="ptag">{p.tag}</p>
            <ul>{p.items.map(i => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <p class="note">Harga mulai dari, per event, belum termasuk PPN (bila berlaku). Rangka gate &amp; layar disediakan klien/venue. Tamu tambahan: {extraRates()} per tamu.</p>
      <Foot id="paket" />
    </section>
  );
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const extraRates = () => TIERS.map(t => `${t.name} ${rp(t.extra)}`).join(', ');

export function Estimasi() {
  const { st, c } = useDeck();
  if (!c.known || c.tamu === null) return null;
  const n = c.tamu;
  const where = c.city && st.kota !== 'na' ? ` · acara di ${c.city}` : '';
  const dayTxt = c.days > 1 ? ` · ${c.days} hari` : '';
  const simple = !c.extraN && c.days === 1 && !c.travel;

  let head: string[];
  let body: (string | preact.JSX.Element)[][];
  if (simple) {
    head = ['Paket', 'Cara check-in', 'Tamu termasuk', 'Estimasi'];
    body = c.rows.map(r => [<b>{r.name}</b>, cap(r.how), `${QUOTA} tamu`, <b>{rp(r.total)}</b>]);
  } else {
    head = ['Paket', `Paket · ${QUOTA} tamu`];
    if (c.extraN) head.push(`${num(c.extraN)} tamu tambahan`);
    if (c.days > 1) head.push(`${c.days - 1} hari berikutnya`);
    if (c.travel) head.push('Perjalanan tim');
    head.push('Estimasi');
    body = c.rows.map(r => {
      const row: (string | preact.JSX.Element)[] = [<><b>{r.name}</b> · {r.how}</>, rp(r.price)];
      if (c.extraN) row.push(rp(r.ex));
      if (c.days > 1) row.push(rp(r.dayAdd));
      if (c.travel) row.push(rp(r.travel));
      row.push(<b>{rp(r.total)}</b>);
      return row;
    });
  }

  const notes: string[] = [];
  if (c.extraN) notes.push(`Tamu tambahan: ${extraRates()} per tamu.`);
  else if (n === QUOTA) notes.push(`${QUOTA} tamu sudah pas dengan kuota tiap paket, jadi tidak ada biaya tamu tambahan.`);
  else notes.push(`Setiap paket sudah termasuk ${QUOTA} tamu, jadi tidak ada biaya tamu tambahan.`);
  if (c.days > 1) notes.push(`Acara ${c.days} hari: hari berikutnya ${num(NEXT_DAY_RATE * 100)}% dari harga paket per hari. Jumlah tamu dihitung dari tamu unik selama acara.`);
  if (c.travel && c.flat) {
    notes.push(c.days > 1
      ? `Perjalanan tim ke ${c.city} untuk 2 orang selama ${c.days} hari acara (transport pulang-pergi, penginapan, transport lokal): ${rp(c.flat)} + ${c.days - 1} × ${rp(TRAVEL_PER_DAY)}.`
      : `Perjalanan tim ke ${c.city} untuk 2 orang, acara 1 hari (transport pulang-pergi, penginapan, transport lokal), +${rp(TRAVEL_PER_DAY)} per hari acara berikutnya.`);
  }
  notes.push('Belum termasuk PPN dan add-on.');
  if (st.kota === 'na') notes.push('Untuk acara di luar Surabaya, ada tambahan biaya perjalanan tim (transport, penginapan & transport lokal), dihitung flat per kota.');

  return (
    <section id="estimasi">
      <p class="eyebrow">Estimasi biaya{where}{dayTxt}</p>
      <h2>Estimasi untuk <span class="hl">{num(n)} tamu</span>.</h2>
      <table class={'est' + (head.length >= 6 ? ' tight' : '')}>
        <tbody>
          <tr>{head.map(h => <th key={h}>{h}</th>)}</tr>
          {body.map((row, i) => (
            <tr key={c.rows[i].key} class={c.rows[i].key === st.pick ? 'pick' : undefined}>
              {row.map((cell, j) => <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p class="note">{notes.join(' ')}</p>
      <Foot id="estimasi" />
    </section>
  );
}

export function Addon() {
  return (
    <section id="addon" class="mint">
      <p class="eyebrow">Add-on</p>
      <h2>Tambah sesuai kebutuhan acara.</h2>
      <div class="addons">
        {ADDONS.map(([name, price]) => <p class="addon" key={name}><span>{name}</span><b>{price}</b></p>)}
      </div>
      <p class="note">Bisa ditambahkan ke paket mana pun dengan harga satuan yang sama.</p>
      <Foot id="addon" />
    </section>
  );
}

const TL = [
  { when: 'Mulai', h: 'Konfirmasi', p: 'Pembayaran pertama dan data awal tamu diterima, persiapan dimulai.' },
  { when: 'Lalu', h: 'Undangan & RSVP', p: 'Undangan + QR terkirim lewat WhatsApp & email, RSVP dipantau.' },
  { when: 'H-3', h: 'Data final', p: 'Batas data final tamu untuk impor dan pemeriksaan.' },
  { when: 'H-1', h: 'Uji coba', p: 'Tes jaringan dan titik check-in. Perubahan kecil masih bisa.' },
  { when: 'Hari-H', h: 'Acara & laporan', p: 'Tim on-site mendampingi check-in, lalu laporan diserahkan.', hday: true },
];

export function Timeline() {
  return (
    <section id="timeline">
      <p class="eyebrow">Timeline</p>
      <h2>Dari konfirmasi sampai <span class="hl">laporan</span>.</h2>
      <div class="tl">
        {TL.map(t => (
          <div class={'tl-item' + (t.hday ? ' hday' : '')} key={t.when}>
            <p class="tl-when">{t.when}</p><h3>{t.h}</h3><p>{t.p}</p>
          </div>
        ))}
      </div>
      <Foot id="timeline" />
    </section>
  );
}

/** Bagi daftar jadi 2 kolom dengan panjang teks yang kira-kira seimbang. */
function splitBalanced(items: string[]): [string[], string[]] {
  const len = (s: string) => s.length + 60;
  const total = items.reduce((a, s) => a + len(s), 0);
  let cut = 0;
  let acc = 0;
  while (cut < items.length && acc + len(items[cut]) / 2 <= total / 2) acc += len(items[cut++]);
  return [items.slice(0, cut), items.slice(cut)];
}

export function Ketentuan() {
  const { c } = useDeck();
  const travelLine = c.out && c.flat
    ? `Tim kami berbasis di Surabaya. Untuk acara di ${c.city}, biaya perjalanan 2 orang tim ${rp(c.flat)} (acara 1 hari), +${rp(TRAVEL_PER_DAY)} per hari acara berikutnya.`
    : 'Tim kami berbasis di Surabaya. Acara di luar Surabaya dikenakan biaya perjalanan tim (transport, penginapan & transport lokal), dihitung flat per kota.';
  const rules = [
    'Harga per event, belum termasuk PPN bila berlaku.',
    'Data final tamu paling lambat H-3.',
    'Perubahan alur atau fitur baru dihitung sebagai pekerjaan tambahan.',
    travelLine,
    'Data event bisa diunduh selama masa aktif, lalu dihapus setelah masa simpan berakhir.',
    'Pembatalan: lebih dari 14 hari sebelum acara 25%, 7–14 hari 50%, kurang dari 7 hari 80% dari nilai kontrak.',
    'Rangka gate & layar (TV/LED) dari klien/venue. Stagy menyediakan sistem, tampilan, dan reader gate.',
  ];
  if (c.days > 1) rules.push(`Acara lebih dari 1 hari: hari berikutnya ${num(NEXT_DAY_RATE * 100)}% dari harga paket per hari. Jumlah tamu dihitung dari tamu unik selama acara.`);
  rules.push('Penawaran berlaku 30 hari sejak tanggal proposal.');
  const [left, right] = splitBalanced(rules);
  const compact = rules.length > 8 || c.out;

  return (
    <section id="ketentuan" class="mint">
      <p class="eyebrow">Pembayaran &amp; ketentuan</p>
      <h2>Termin pembayaran.</h2>
      <div class="terms">
        <div class="term"><p class="big">50%</p><p>Di depan, saat konfirmasi</p></div>
        <div class="term"><p class="big">50%</p><p>Sebelum hari acara</p></div>
      </div>
      <div class={'rules2' + (compact ? ' compact' : '')}>
        <ul class="rules">{left.map(r => <li key={r}>{r}</li>)}</ul>
        <ul class="rules">{right.map(r => <li key={r}>{r}</li>)}</ul>
      </div>
      <Foot id="ketentuan" />
    </section>
  );
}

export function Penutup() {
  const { klien, evt } = useDeck();
  return (
    <section id="penutup" class="dark">
      <p class="eyebrow">Langkah berikutnya</p>
      <h2>Siap membuat {evt} <span class="hl">{klien}</span> lebih rapi?</h2>
      <div class="next">
        <Card n="01" title="Demo singkat">Kami tunjukkan alurnya sesuai jenis dan skala acara Anda.</Card>
        <Card n="02" title="Pilih paket">Kami sesuaikan paket dan add-on dengan kebutuhan acara.</Card>
        <Card n="03" title="Konfirmasi">Kirim data awal tamu, persiapan langsung dimulai.</Card>
      </div>
      <div class="contact">
        <div>
          <p><b>{CONTACT.name}</b></p>
          <p>WhatsApp <a href={CONTACT.waLink}>{CONTACT.waDisplay}</a> · {CONTACT.email}</p>
          <p><a href={`https://${CONTACT.site}`}>{CONTACT.site}</a></p>
        </div>
        <img class="end-logo" src={logo} alt="Logo Stagy" />
      </div>
    </section>
  );
}

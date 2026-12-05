import logo from '../assets/logo.png';
import { tglID } from '../lib/format';
import { useDeck } from './context';
import { Card, Foot } from './parts';

export function Cover() {
  const { st, klien, pic, pt, evt } = useDeck();
  return (
    <section id="cover" class="dark">
      <img class="cover-logo" src={logo} alt="Logo Stagy" />
      <p class="cover-tag">Proposal Layanan · Untuk {klien}</p>
      <h1>Registrasi &amp; check-in {evt} <span class="hl">{klien}</span>, beres dalam satu sistem.</h1>
      <div class="cover-meta">
        <p><b>Disiapkan untuk</b>{pic}, {pt}</p>
        <p><b>Tanggal</b>{tglID(st.tgl)}</p>
        <p><b>Berlaku</b>30 hari</p>
      </div>
    </section>
  );
}

export function Tantangan() {
  return (
    <section id="tantangan" class="mint">
      <p class="eyebrow">Tantangan</p>
      <h2>Urusan tamu sering jadi <span class="hl">titik rawan</span> acara.</h2>
      <div class="cards">
        <Card n="01" title="Data tamu tercecer">Daftar tamu berpindah-pindah antar file Excel. Nomor WhatsApp berantakan dan konfirmasi kehadiran sulit dilacak.</Card>
        <Card n="02" title="Antrean di meja registrasi">Pencarian nama manual membuat tamu menunggu, apalagi saat banyak tamu VIP datang bersamaan.</Card>
        <Card n="03" title="Laporan datang terlambat">Rekap kehadiran baru selesai beberapa hari setelah acara, padahal klien ingin datanya cepat.</Card>
      </div>
      <Foot id="tantangan" />
    </section>
  );
}

export function Solusi() {
  const pills = ['Data tamu terlindungi', 'Tim on-site saat hari-H', 'Harga per event, tanpa langganan', 'Branding EO atau klien di semua paket'];
  return (
    <section id="solusi" class="dark">
      <p class="eyebrow">Solusi</p>
      <p class="statement">Dari undangan sampai laporan, <span class="hl">semua</span> di satu sistem.</p>
      <p class="lead">Import tamu, kirim undangan QR lewat WhatsApp &amp; email, check-in cepat di venue, lalu laporan kehadiran siap dikirim begitu acara selesai.</p>
      <div class="pills">{pills.map(p => <p class="pill" key={p}>{p}</p>)}</div>
      <Foot id="solusi" />
    </section>
  );
}

const ALUR: [string, string, string, string][] = [
  ['01', 'Kirim data tamu', 'Kirim Excel daftar tamu, atau bagikan link registrasi online.', 'Rapikan data & nomor WhatsApp, atur level tamu dan persetujuan.'],
  ['02', 'Undangan terkirim', 'Setujui isi undangan.', 'Kirim undangan + QR lewat WhatsApp & email, pantau RSVP.'],
  ['03', 'Check-in di venue', 'Fokus ke jalannya acara.', 'Scan QR, tap ID card, atau gate otomatis. Layar welcome & check-in per sesi.'],
  ['04', 'Laporan siap', 'Terima dan teruskan laporan.', 'Dashboard real-time, laporan harian & per sesi, export Excel.'],
];

export function Alur() {
  return (
    <section id="alur">
      <p class="eyebrow">Cara kerja</p>
      <h2>Empat langkah, dari data tamu sampai <span class="hl">laporan</span>.</h2>
      <table class="flow">
        <tbody>
          <tr><th>Langkah</th><th>Anda</th><th>Tim Stagy</th></tr>
          {ALUR.map(([n, step, anda, tim]) => (
            <tr key={n}><td class="step"><span>{n}</span>{step}</td><td>{anda}</td><td>{tim}</td></tr>
          ))}
        </tbody>
      </table>
      <Foot id="alur" />
    </section>
  );
}

type Step = { t: string; b: string; pk?: string };
const FLOW: { n: string; h: string; end?: boolean; steps: Step[] }[] = [
  { n: '01', h: 'Sebelum acara', steps: [
    { t: 'Data tamu masuk', b: 'Excel atau link registrasi online' },
    { t: 'Data dirapikan', b: 'Level VVIP / VIP / Regular & persetujuan' },
    { t: 'Undangan terkirim', b: 'QR lewat WhatsApp & email massal' },
    { t: 'RSVP terpantau', b: 'Data final paling lambat H-3' },
  ] },
  { n: '02', h: 'Di venue', steps: [
    { t: 'Scan QR', pk: 'Basic', b: 'Kamera HP atau scanner' },
    { t: 'Tap ID card', pk: 'Professional', b: 'ID card + lanyard' },
    { t: 'Lewat gate', pk: 'Enterprise', b: 'Terbaca dari ±4–6 m tanpa berhenti' },
    { t: 'Tamu disambut', b: 'Layar welcome, tercatat per sesi' },
  ] },
  { n: '03', h: 'Saat acara', steps: [
    { t: 'Door prize', b: 'Undian dari tamu yang hadir, di layar besar' },
    { t: 'Pemenang dikabari', b: 'Notifikasi WhatsApp otomatis' },
    { t: 'Sertifikat', b: 'PDF otomatis, cetak sebagai add-on' },
  ] },
  { n: '04', h: 'Sesudah acara', end: true, steps: [
    { t: 'Dashboard real-time', b: 'Per level tamu & per sesi' },
    { t: 'Laporan harian & sesi', b: 'Gate & scan meja tercatat terpisah' },
    { t: 'Export Excel', b: 'Sekali klik, siap dikirim ke klien' },
    { t: 'Data aman', b: 'Dihapus setelah masa simpan' },
  ] },
];

export function AlurLengkap() {
  return (
    <section id="alurlengkap">
      <p class="eyebrow">Alur lengkap · dari data peserta sampai laporan</p>
      <h2>Satu alur, <span class="hl">dari data masuk sampai laporan</span>.</h2>
      <div class="ff1">
        {FLOW.map(col => (
          <div class={'ff1-col' + (col.end ? ' ff-end' : '')} key={col.n}>
            <div class="ff1-head"><p class="num">{col.n}</p><h3>{col.h}</h3></div>
            {col.steps.map(s => (
              <div class="ff1-step" key={s.t}>
                <p class="ff1-t">{s.t}{s.pk && <> <span class="ff1-pk">{s.pk}</span></>}</p>
                <p class="ff1-b">{s.b}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Foot id="alurlengkap" />
    </section>
  );
}

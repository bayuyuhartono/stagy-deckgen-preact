import shotSebelum from '../assets/s-sebelum.jpg';
import shotVenue from '../assets/s-venue.jpg';
import shotMomen from '../assets/s-momen.jpg';
import shotLaporan from '../assets/s-laporan.jpg';
import { Card, FeatSlide, Foot } from './parts';

export const Sebelum = () => (
  <FeatSlide id="sebelum" eyebrow="01 · Sebelum event" title="Tamu terdata, undangan terkirim."
    items={['Import data tamu dari Excel', 'Link registrasi online + persetujuan', 'Level tamu VVIP / VIP / Regular', 'Undangan WhatsApp & email massal', 'RSVP + e-ticket QR otomatis']}
    shot={shotSebelum} alt="Daftar undangan dengan status kirim WhatsApp dan email" />
);

export const Venue = () => (
  <FeatSlide id="venue" mint eyebrow="02 · Di venue" title="Check-in cepat, antrean pendek."
    items={['Scan QR pakai kamera HP atau scanner', 'Tap ID card atau gate otomatis', 'Layar welcome menyapa tamu', 'Check-in per ruangan & sesi', 'Cetak ID card & serah terima merchandise']}
    shot={shotVenue} alt="Layar welcome menampilkan tamu yang sudah check-in" />
);

export const Momen = () => (
  <FeatSlide id="momen" eyebrow="03 · Momen acara" title="Momen yang diingat tamu."
    items={['Door prize di layar besar', 'Notifikasi WhatsApp ke pemenang', 'Riwayat pemenang & serah terima hadiah', 'Sertifikat PDF otomatis']}
    shot={shotMomen} alt="Layar undian door prize di panggung" />
);

export const Laporan = () => (
  <FeatSlide id="laporan" mint eyebrow="04 · Sesudah event" title="Laporan siap dikirim ke klien."
    items={['Dashboard kehadiran real-time', 'Laporan harian & per sesi', 'Export Excel sekali klik']}
    shot={shotLaporan} alt="Dashboard kehadiran real-time" />
);

export function LongRange() {
  const pills = ['Hanya tamu yang disetujui yang lolos', 'Check-in keliru bisa dibatalkan', 'Tersedia di paket Enterprise & Custom'];
  return (
    <section id="longrange">
      <p class="eyebrow">Check-in long range · gate otomatis</p>
      <h2>Tamu cukup lewat, check-in <span class="hl">tercatat sendiri</span>.</h2>
      <div class="cards">
        <Card n="01" title="Kartu dipasangkan">Di meja registrasi, tamu menerima ID card UHF + lanyard yang langsung terhubung ke datanya.</Card>
        <Card n="02" title="Lewat gerbang">Gerbang membaca kartu dari jarak ±4–6 m. Tamu terus berjalan, tanpa berhenti atau scan.</Card>
        <Card n="03" title="Tercatat otomatis">Check-in langsung masuk dashboard real-time, dan layar welcome menyapa tamu.</Card>
        <Card n="04" title="Terpantau rapi">Check-in lewat gerbang ditandai terpisah dari scan meja di laporan.</Card>
      </div>
      <div class="pills lr-pills">{pills.map(p => <p class="pill" key={p}>{p}</p>)}</div>
      <Foot id="longrange" />
    </section>
  );
}

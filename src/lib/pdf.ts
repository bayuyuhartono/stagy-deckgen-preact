/**
 * PDF dari slide: tiap <section> 1920×1080 di-render ke canvas (html2canvas),
 * lalu disusun jadi PDF 16:9 (jsPDF). Library dimuat lazy saat tombol diklik
 * supaya bundle awal tetap kecil.
 */

const PAGE_W = 1440; // pt
const PAGE_H = 810;

const imagesReady = (root: HTMLElement) =>
  Promise.all(
    [...root.querySelectorAll('img')].map(img =>
      img.complete ? Promise.resolve() : new Promise<void>(r => { img.onload = img.onerror = () => r(); }),
    ),
  );

/** Background-image (.shot) tidak ikut ditunggu oleh <img>, jadi dimuat manual. */
const backgroundsReady = (root: HTMLElement) =>
  Promise.all(
    [...root.querySelectorAll<HTMLElement>('[style*="background-image"]')].map(el => {
      const m = /url\(["']?(.+?)["']?\)/.exec(el.style.backgroundImage);
      if (!m) return Promise.resolve();
      return new Promise<void>(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = m[1]; });
    }),
  );

export async function buildPdf(
  sections: HTMLElement[],
  onProgress: (done: number, total: number) => void,
): Promise<Blob> {
  if (sections.length === 0) throw new Error('Pilih minimal satu slide sebelum Download PDF.');
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import('html2canvas'), import('jspdf')]);
  await document.fonts.ready;

  const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: [PAGE_W, PAGE_H], compress: true });
  for (let i = 0; i < sections.length; i++) {
    onProgress(i, sections.length);
    const sec = sections[i];
    await Promise.all([imagesReady(sec), backgroundsReady(sec)]);
    const canvas = await html2canvas(sec, { width: 1920, height: 1080, scale: 1.25, backgroundColor: null, logging: false });
    if (i > 0) pdf.addPage([PAGE_W, PAGE_H], 'landscape');
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, PAGE_W, PAGE_H, undefined, 'FAST');
  }
  onProgress(sections.length, sections.length);
  return pdf.output('blob');
}

/* ---------- Simpan file ---------- */

interface DownloadsApi {
  save(req: { filename: string; data: Blob | string | ArrayBuffer }): Promise<{ status: 'saved' | 'delivered' }>;
}
declare global {
  interface Window {
    /** Ada saat halaman dibuka sebagai artifact di claude.ai (capability "downloads"). */
    claude?: { use(name: 'downloads'): Promise<DownloadsApi | null> };
  }
}

export interface SaveResult { ok: boolean; message: string }

/**
 * Di artifact claude.ai: lewat capability "downloads" (viewer konfirmasi dulu).
 * Di localhost / hosting biasa: <a download> standar.
 */
export async function saveFile(filename: string, blob: Blob): Promise<SaveResult> {
  if (window.claude?.use) {
    let dl: DownloadsApi | null = null;
    try { dl = await window.claude.use('downloads'); } catch { dl = null; }
    if (!dl) return { ok: false, message: 'Tampilan ini tidak bisa menyimpan file. Buka halaman ini langsung di claude.ai lalu coba lagi.' };
    try {
      await dl.save({ filename, data: blob });
      return { ok: true, message: '' };
    } catch (e) {
      const code = (e as { code?: string })?.code;
      if (code === 'declined') return { ok: false, message: 'Penyimpanan dibatalkan.' };
      if (code === 'rate_limited') return { ok: false, message: 'Masih ada konfirmasi terbuka, tunggu sebentar.' };
      return { ok: false, message: 'Gagal menyimpan: ' + (code ?? String(e)) };
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return { ok: true, message: '' };
}

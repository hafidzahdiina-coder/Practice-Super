import { TpUnit } from '../data/grade7Data';

export interface StudentQuestionDetail {
  no: number;
  tpCode: string;
  sourceLabel: string;
  topic: string;
  prompt: string;
  studentAnswer: string;
  correctAnswer: string;
  status: 'Benar' | 'Sebagian' | 'Salah' | 'Kosong';
}

export interface StudentResultRecord {
  id: string;
  timestampIso: string;
  dateFormatted: string;
  studentName: string;
  presetTitle: string;
  score: number;
  earnedPoints: number;
  totalQuestions: number;
  status: 'LULUS' | 'BELUM LULUS' | 'DISKUALIFIKASI' | 'SELESAI';
  violations: number;
  attemptCount: number;
  durationUsedSec: number;
  details: StudentQuestionDetail[];
}

const STORAGE_KEY = 'matematika_kelas7_ocean_history_v1';

function escapeHtml(value: string | number): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMathPlain(text: string): string {
  return text
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\ne/g, '≠')
    .replace(/\^\{([^}]+)\}/g, '^$1');
}

function triggerHtmlDownload(filename: string, htmlContent: string): void {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function loadResultHistory(): StudentResultRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveResultToHistory(record: StudentResultRecord): StudentResultRecord[] {
  const existing = loadResultHistory();
  const updated = [record, ...existing].slice(0, 200);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearResultHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins} menit ${secs} detik`;
}

export function downloadTpWorksheetHTML(tp: TpUnit, includeAnswers: boolean): void {
  const slug = tp.code.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const pgItems = tp.extraObjective
    .map((q, idx) => {
      const opts = q.options
        .map((o) => `<div style="margin:3px 0 3px 18px;">${escapeHtml(o.id)}. ${escapeHtml(formatMathPlain(o.text))}</div>`)
        .join('');
      const ans = includeAnswers
        ? `<div style="margin-top:6px;padding:8px 12px;background:#E0F2FE;border-radius:8px;font-size:13px;color:#0C4A6E;"><strong>Kunci: ${escapeHtml(q.correctOptionIds.join(', '))}</strong> — ${escapeHtml(formatMathPlain(q.explanation))}</div>`
        : '';
      return `<div style="margin-bottom:14px;"><div><strong>${idx + 1}.</strong> ${escapeHtml(formatMathPlain(q.prompt))}</div>${opts}${ans}</div>`;
    })
    .join('');

  const essayItems = tp.extraEssays
    .map((e) => {
      const blanksHtml = e.blanks
        .map((b) => {
          const label = b.label ? `<span style="font-weight:700;color:#0369A1;min-width:170px;">${escapeHtml(b.label)}</span>` : '';
          const unit = b.unit ? `<span style="font-weight:700;color:#475569;">${escapeHtml(b.unit)}</span>` : '';
          return `<div style="display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap;">${label}<span style="display:inline-block;min-width:210px;height:28px;border:1.5px solid #7DD3FC;border-radius:8px;background:#F8FAFC;"></span>${unit}</div>`;
        })
        .join('');

      const workspace = includeAnswers
        ? `<div style="margin-top:8px;padding:8px 12px;background:#E0F2FE;border-radius:8px;font-size:13px;color:#0C4A6E;"><strong>Kunci: ${escapeHtml(formatMathPlain(e.answerKey))}</strong><br>${e.explanation
            .map((s) => `• ${escapeHtml(formatMathPlain(s))}`)
            .join('<br>')}</div>`
        : `<div style="margin-top:8px;padding:10px 12px;border:1.5px dashed #BAE6FD;border-radius:10px;background:#F0F9FF;"><div style="font-size:11.5px;font-weight:700;color:#0369A1;margin-bottom:4px;">Ruang Menjawab:</div>${blanksHtml}<div style="margin-top:10px;padding-top:6px;border-top:1px dashed #BAE6FD;font-size:11px;color:#64748B;height:38px;">Ruang Coretan / Cara Hitung:</div></div>`;
      return `<div style="margin-bottom:16px;"><div><strong>${e.number}.</strong> ${escapeHtml(formatMathPlain(e.prompt))}</div>${workspace}</div>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tugas Tambahan ${escapeHtml(tp.code)} - Matematika Kelas 7</title>
  <style>
    body { font-family: 'Segoe UI', system-ui, sans-serif; background:#F2F9FD; color:#0B2545; margin:0; padding:24px 16px; }
    .wrap { max-width:840px; margin:0 auto; background:#FFFFFF; border:2px solid #BAE6FD; border-radius:20px; padding:28px; }
    h1 { margin:0 0 6px; font-size:22px; color:#0C4A6E; }
    h2 { font-size:16px; color:#0369A1; margin:20px 0 10px; border-bottom:1px solid #E0F2FE; padding-bottom:6px; }
    .meta { color:#475569; font-size:13.5px; margin-bottom:16px; }
    .materi { background:#F0F9FF; border:1px solid #BAE6FD; border-radius:14px; padding:14px 16px; font-size:13.5px; }
    .print-btn { margin-top:18px; padding:10px 18px; border-radius:10px; border:0; background:#0284C7; color:#FFFFFF; font-weight:700; cursor:pointer; }
    @media print { .print-btn { display:none; } body { background:#FFF; padding:0; } .wrap { border:0; padding:0; } }
  </style>
</head>
<body>
  <div class="wrap">
    <div style="font-size:12px;font-weight:700;color:#0284C7;">MATEMATIKA KELAS 7 · ${escapeHtml(tp.babTitle)} · ${escapeHtml(tp.code)}</div>
    <h1>Lembar Tugas Tambahan ${includeAnswers ? '& Kunci Jawaban ' : ''}${escapeHtml(tp.code)}</h1>
    <div class="meta">${escapeHtml(tp.title)}</div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px;margin-bottom:16px;">
      <div>Nama: ___________________________</div>
      <div>Kelas / Absen: __________________</div>
    </div>

    <div class="materi">
      <strong>Ringkasan Materi ${escapeHtml(tp.code)}:</strong>
      <ul style="margin:6px 0 0 18px;padding:0;">
        ${tp.material.summaryPoints.map((p) => `<li style="margin-bottom:4px;">${escapeHtml(formatMathPlain(p))}</li>`).join('')}
      </ul>
    </div>

    <h2>A. Pilihan Ganda</h2>
    ${pgItems}

    <h2>B. Isian Singkat</h2>
    ${essayItems}

    <button class="print-btn" onclick="window.print()">Cetak / Simpan PDF</button>
  </div>
</body>
</html>`;

  triggerHtmlDownload(
    `tugas-tambahan-${slug}${includeAnswers ? '-plus-kunci' : ''}.html`,
    html
  );
}

export function downloadStudentResultHTML(
  record: StudentResultRecord,
  isTeacherMode = false
): void {
  const safeName =
    record.studentName
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '') || 'siswa';

  const benarCount = record.details.filter((d) => d.status === 'Benar').length;
  const sebagianCount = record.details.filter((d) => d.status === 'Sebagian').length;
  const salahCount = record.details.filter((d) => d.status === 'Salah').length;
  const kosongCount = record.details.filter((d) => d.status === 'Kosong').length;

  const statusBadgeColor =
    record.status === 'LULUS' || record.status === 'SELESAI'
      ? '#0F766E;background:#CCFBF1;border-color:#5EEAD4'
      : record.status === 'DISKUALIFIKASI'
      ? '#BE123C;background:#FFE4E6;border-color:#FDA4AF'
      : '#B45309;background:#FEF3C7;border-color:#FCD34D';

  const rowsHtml = record.details
    .map((d) => {
      const rowColor =
        d.status === 'Benar'
          ? '#0F766E;background:#F0FDFA'
          : d.status === 'Sebagian'
          ? '#B45309;background:#FFFBEB'
          : '#BE123C;background:#FFF1F2';
      const keyCell = isTeacherMode
        ? `<td style="color:#0F766E;font-weight:600;">${escapeHtml(formatMathPlain(d.correctAnswer))}</td>`
        : '';
      return `
        <tr>
          <td style="text-align:center;font-weight:700;">${d.no}</td>
          <td>${escapeHtml(d.tpCode)} · ${escapeHtml(d.sourceLabel)}<br><small style="color:#64748B;">${escapeHtml(d.topic)}</small></td>
          <td>${escapeHtml(formatMathPlain(d.prompt || '-'))}</td>
          <td>${escapeHtml(formatMathPlain(d.studentAnswer))}</td>
          ${keyCell}
          <td style="text-align:center;"><span style="display:inline-block;padding:4px 10px;border-radius:10px;font-weight:700;font-size:12px;color:${rowColor};">${escapeHtml(d.status)}</span></td>
        </tr>`;
    })
    .join('');

  const keyHeader = isTeacherMode ? '<th style="width:170px;">Kunci Benar</th>' : '';

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hasil Tugas Matematika Kelas 7 - ${escapeHtml(record.studentName)}</title>
  <style>
    body { font-family: 'Segoe UI', system-ui, sans-serif; background:#F2F9FD; color:#0B2545; margin:0; padding:24px 16px; }
    .wrap { max-width:960px; margin:0 auto; background:#FFFFFF; border:2px solid #BAE6FD; border-radius:24px; padding:28px; }
    h1 { margin:0 0 6px; font-size:24px; color:#0C4A6E; }
    .meta { color:#475569; font-size:14px; margin-bottom:20px; }
    .summary { display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:12px; margin-bottom:24px; }
    .box { background:#F0F9FF; border:1.5px solid #BAE6FD; border-radius:16px; padding:14px; }
    .box small { display:block; color:#0369A1; font-size:12px; margin-bottom:4px; }
    .box strong { font-size:18px; }
    table { width:100%; border-collapse:collapse; font-size:13.5px; margin-top:12px; }
    th, td { border:1px solid #BAE6FD; padding:10px; text-align:left; vertical-align:top; }
    th { background:#E0F2FE; font-size:12px; text-transform:uppercase; color:#0C4A6E; }
    .print-btn { margin-top:18px; padding:10px 18px; border-radius:12px; border:0; background:#0284C7; color:#FFFFFF; font-weight:700; cursor:pointer; }
    @media print { .print-btn { display:none; } body { background:#FFF; padding:0; } .wrap { border:0; padding:0; } }
  </style>
</head>
<body>
  <div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
      <div>
        <h1>Laporan Hasil Tugas Matematika Kelas 7</h1>
        <div class="meta">${escapeHtml(record.presetTitle)} · ${escapeHtml(record.dateFormatted)}</div>
      </div>
      <div style="padding:8px 16px;border-radius:14px;border:2px solid;font-weight:800;color:${statusBadgeColor};">
        ${escapeHtml(record.status)} (KKM 78)
      </div>
    </div>

    <div class="summary">
      <div class="box"><small>Nama Siswa</small><strong>${escapeHtml(record.studentName)}</strong></div>
      <div class="box"><small>Skor Akhir</small><strong>${record.score} / 100</strong></div>
      <div class="box"><small>Poin Benar</small><strong>${record.earnedPoints} / ${record.totalQuestions}</strong></div>
      <div class="box"><small>Rincian Soal</small><strong>${benarCount} Benar${sebagianCount ? ` · ${sebagianCount} Sebagian` : ''} · ${salahCount} Salah · ${kosongCount} Kosong</strong></div>
      <div class="box"><small>Pelanggaran Layar</small><strong>${record.violations} / 3</strong></div>
      <div class="box"><small>Durasi Pengerjaan</small><strong>${escapeHtml(formatDuration(record.durationUsedSec))}</strong></div>
    </div>

    <h2 style="font-size:18px;margin:0 0 8px;">Rincian Jawaban Per Soal</h2>
    <table>
      <thead>
        <tr>
          <th style="width:45px;text-align:center;">No</th>
          <th style="width:160px;">TP &amp; Topik</th>
          <th>Pertanyaan</th>
          <th style="width:170px;">Jawaban Siswa</th>
          ${keyHeader}
          <th style="width:95px;text-align:center;">Status</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>

    <button class="print-btn" onclick="window.print()">Cetak / Simpan PDF Halaman Ini</button>
  </div>
</body>
</html>`;

  triggerHtmlDownload(`hasil-matematika7-${safeName}.html`, html);
}

export function downloadAllStudentsHTML(records: StudentResultRecord[]): void {
  const rowsHtml = records
    .map(
      (r, idx) => `
      <tr>
        <td style="text-align:center;">${idx + 1}</td>
        <td><strong>${escapeHtml(r.studentName)}</strong></td>
        <td>${escapeHtml(r.presetTitle)}</td>
        <td style="text-align:center;font-weight:700;">${r.score} / 100</td>
        <td style="text-align:center;">${r.earnedPoints} / ${r.totalQuestions}</td>
        <td style="text-align:center;font-weight:700;color:${
          r.status === 'LULUS' || r.status === 'SELESAI' ? '#0F766E' : r.status === 'DISKUALIFIKASI' ? '#BE123C' : '#B45309'
        };">${escapeHtml(r.status)}</td>
        <td style="text-align:center;">${r.violations}/3</td>
        <td>${escapeHtml(formatDuration(r.durationUsedSec))}</td>
        <td>${escapeHtml(r.dateFormatted)}</td>
      </tr>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rekap Hasil Semua Siswa - Matematika Kelas 7</title>
  <style>
    body { font-family: 'Segoe UI', system-ui, sans-serif; background:#F2F9FD; color:#0B2545; margin:0; padding:24px 16px; }
    .wrap { max-width:1040px; margin:0 auto; background:#FFFFFF; border:2px solid #BAE6FD; border-radius:24px; padding:28px; }
    h1 { margin:0 0 6px; font-size:24px; color:#0C4A6E; }
    table { width:100%; border-collapse:collapse; font-size:13.5px; margin-top:16px; }
    th, td { border:1px solid #BAE6FD; padding:10px; text-align:left; }
    th { background:#E0F2FE; font-size:12px; text-transform:uppercase; color:#0C4A6E; }
    .print-btn { margin-top:18px; padding:10px 18px; border-radius:12px; border:0; background:#0284C7; color:#FFFFFF; font-weight:700; cursor:pointer; }
    @media print { .print-btn { display:none; } body { background:#FFF; padding:0; } .wrap { border:0; padding:0; } }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Rekap Hasil Tugas Matematika Kelas 7 (${records.length} Siswa)</h1>
    <div style="color:#475569;font-size:14px;">Dicetak pada ${escapeHtml(
      new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'short' }).format(new Date())
    )}</div>
    <table>
      <thead>
        <tr>
          <th style="width:40px;text-align:center;">No</th>
          <th>Nama Siswa</th>
          <th>Paket / TP</th>
          <th style="text-align:center;">Skor</th>
          <th style="text-align:center;">Poin</th>
          <th style="text-align:center;">Status (KKM 78)</th>
          <th style="text-align:center;">Pelanggaran</th>
          <th>Durasi</th>
          <th>Tanggal</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <button class="print-btn" onclick="window.print()">Cetak / Simpan PDF Rekap Ini</button>
  </div>
</body>
</html>`;

  const todaySlug = new Date().toISOString().slice(0, 10);
  triggerHtmlDownload(`rekap-matematika7-${todaySlug}.html`, html);
}

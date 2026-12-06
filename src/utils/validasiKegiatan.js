const PRIORITAS_VALID = new Set(['rendah', 'sedang', 'tinggi']);
const POLA_EMAIL = /^\S+@\S+\.\S+$/;
const POLA_TANGGAL = /^\d{4}-\d{2}-\d{2}$/;

export function validasiJudulKegiatan(teksMentah) {
  const teks = (teksMentah || '').trim();
  if (!teks) {
    return 'Judul kegiatan wajib diisi.';
  }
  if (teks.length < 3) {
    return 'Judul kegiatan minimal 3 karakter.';
  }
  if (teks.length > 100) {
    return 'Judul kegiatan maksimal 100 karakter.';
  }
  return '';
}

export function validasiDataKegiatan({
  teks = '',
  prioritas = 'sedang',
  tenggat = '',
  emailKolaborator = '',
  catatan = '',
}) {
  const errors = {};

  const errorJudul = validasiJudulKegiatan(teks);
  if (errorJudul) {
    errors.teks = errorJudul;
  }

  if (!PRIORITAS_VALID.has(prioritas)) {
    errors.prioritas = 'Pilih tingkat prioritas yang valid.';
  }

  const tenggatBersih = tenggat.trim();
  if (tenggatBersih) {
    const tanggalObj = new Date(`${tenggatBersih}T00:00:00`);
    if (!POLA_TANGGAL.test(tenggatBersih) || Number.isNaN(tanggalObj.getTime())) {
      errors.tenggat = 'Format tanggal tenggat tidak valid.';
    }
  }

  const emailBersih = emailKolaborator.trim();
  if (emailBersih && !POLA_EMAIL.test(emailBersih)) {
    errors.emailKolaborator = 'Format email tidak valid (contoh: nama@kampus.ac.id).';
  }

  if (catatan.trim().length > 300) {
    errors.catatan = 'Catatan tambahan maksimal 300 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

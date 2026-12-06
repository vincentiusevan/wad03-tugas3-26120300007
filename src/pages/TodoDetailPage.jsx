import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { validasiDataKegiatan } from '../utils/validasiKegiatan';

function DetailEditForm({ item, onUbah }) {
  const [teks, setTeks] = useState(item.teks);
  const [prioritas, setPrioritas] = useState(item.prioritas || 'sedang');
  const [tenggat, setTenggat] = useState(item.tenggat || '');
  const [emailKolaborator, setEmailKolaborator] = useState(item.emailKolaborator || '');
  const [catatan, setCatatan] = useState(item.catatan || '');
  const [errors, setErrors] = useState({});
  const [pesanSukses, setPesanSukses] = useState('');

  function bersihkanFeedback(namaField) {
    if (pesanSukses) setPesanSukses('');
    if (errors[namaField]) {
      setErrors((prev) => {
        const salinan = { ...prev };
        delete salinan[namaField];
        return salinan;
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const hasil = validasiDataKegiatan({
      teks,
      prioritas,
      tenggat,
      emailKolaborator,
      catatan,
    });

    if (!hasil.valid) {
      setErrors(hasil.errors);
      setPesanSukses('');
      return;
    }

    onUbah(item.id, {
      teks: teks.trim(),
      prioritas,
      tenggat: tenggat.trim(),
      emailKolaborator: emailKolaborator.trim(),
      catatan: catatan.trim(),
    });

    setErrors({});
    setPesanSukses('Perubahan detail kegiatan berhasil disimpan.');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="detail-judul">
            Judul Kegiatan *
          </label>
          <input
            id="detail-judul"
            type="text"
            className="form-input"
            value={teks}
            onChange={(e) => {
              setTeks(e.target.value);
              bersihkanFeedback('teks');
            }}
            aria-invalid={Boolean(errors.teks)}
            aria-describedby={errors.teks ? 'detail-error-judul' : undefined}
          />
          {errors.teks && (
            <p id="detail-error-judul" className="form-error" role="alert">
              {errors.teks}
            </p>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="detail-prioritas">
            Prioritas
          </label>
          <select
            id="detail-prioritas"
            className="form-select"
            value={prioritas}
            onChange={(e) => {
              setPrioritas(e.target.value);
              bersihkanFeedback('prioritas');
            }}
            aria-invalid={Boolean(errors.prioritas)}
            aria-describedby={errors.prioritas ? 'detail-error-prioritas' : undefined}
          >
            <option value="rendah">Rendah</option>
            <option value="sedang">Sedang</option>
            <option value="tinggi">Tinggi</option>
          </select>
          {errors.prioritas && (
            <p id="detail-error-prioritas" className="form-error" role="alert">
              {errors.prioritas}
            </p>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="detail-tenggat">
            Tenggat Waktu (Opsional)
          </label>
          <input
            id="detail-tenggat"
            type="date"
            className="form-input"
            value={tenggat}
            onChange={(e) => {
              setTenggat(e.target.value);
              bersihkanFeedback('tenggat');
            }}
            aria-invalid={Boolean(errors.tenggat)}
            aria-describedby={errors.tenggat ? 'detail-error-tenggat' : undefined}
          />
          {errors.tenggat && (
            <p id="detail-error-tenggat" className="form-error" role="alert">
              {errors.tenggat}
            </p>
          )}
        </div>

        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="detail-email">
            Email Kolaborator (Opsional)
          </label>
          <input
            id="detail-email"
            type="email"
            className="form-input"
            value={emailKolaborator}
            onChange={(e) => {
              setEmailKolaborator(e.target.value);
              bersihkanFeedback('emailKolaborator');
            }}
            placeholder="Contoh: rekan@kampus.ac.id"
            aria-invalid={Boolean(errors.emailKolaborator)}
            aria-describedby={errors.emailKolaborator ? 'detail-error-email' : undefined}
          />
          {errors.emailKolaborator && (
            <p id="detail-error-email" className="form-error" role="alert">
              {errors.emailKolaborator}
            </p>
          )}
        </div>

        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="detail-catatan">
            Catatan Tambahan (Maksimal 300 karakter)
          </label>
          <textarea
            id="detail-catatan"
            className="form-textarea"
            value={catatan}
            onChange={(e) => {
              setCatatan(e.target.value);
              bersihkanFeedback('catatan');
            }}
            placeholder="Tulis rincian langkah, tautan referensi, atau catatan pengerjaan..."
            aria-invalid={Boolean(errors.catatan)}
            aria-describedby={errors.catatan ? 'detail-error-catatan' : 'detail-hint-catatan'}
          />
          <p id="detail-hint-catatan" className="form-hint">
            {catatan.trim().length}/300 karakter
          </p>
          {errors.catatan && (
            <p id="detail-error-catatan" className="form-error" role="alert">
              {errors.catatan}
            </p>
          )}
        </div>
      </div>

      {pesanSukses && (
        <p className="form-success" role="status">
          {pesanSukses}
        </p>
      )}

      <div>
        <button type="submit" className="btn btn-primary">
          Simpan Perubahan Detail
        </button>
      </div>
    </form>
  );
}

function TodoDetailPage({ items, onToggle, onUbah, onHapus }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find((it) => String(it.id) === String(id));

  if (!item) {
    return (
      <section className="card" aria-labelledby="heading-tidak-ditemukan">
        <h2 id="heading-tidak-ditemukan" className="section-title">
          Kegiatan Tidak Ditemukan
        </h2>
        <p className="detail-description" role="alert">
          Kegiatan dengan ID <code>{id}</code> tidak ditemukan di penyimpanan lokal atau sudah dihapus.
        </p>
        <div className="detail-footer-actions">
          <Link to="/" className="btn btn-primary btn-link">
            Kembali ke Daftar Kegiatan
          </Link>
        </div>
      </section>
    );
  }

  function handleHapus() {
    onHapus(item.id);
    navigate('/');
  }

  return (
    <>
      <section className="card" aria-labelledby="heading-detail">
        <div className="detail-top-bar">
          <Link to="/" className="back-link">
            &larr; Kembali ke Daftar Kegiatan
          </Link>
          <span className={`status-badge ${item.selesai ? 'badge-done' : 'badge-active'}`}>
            {item.selesai ? 'Selesai' : 'Aktif'}
          </span>
        </div>

        <h2 id="heading-detail" className="detail-heading">
          {item.teks}
        </h2>

        <dl className="detail-meta-grid">
          <div className="detail-meta-item">
            <dt>ID Kegiatan</dt>
            <dd><code>{item.id}</code></dd>
          </div>
          <div className="detail-meta-item">
            <dt>Sumber Data</dt>
            <dd>{item.sumber === 'api' ? 'Impor dari API Publik (JSONPlaceholder)' : 'Dibuat secara lokal'}</dd>
          </div>
          <div className="detail-meta-item">
            <dt>Prioritas</dt>
            <dd>{(item.prioritas || 'sedang').toUpperCase()}</dd>
          </div>
          <div className="detail-meta-item">
            <dt>Tenggat Waktu</dt>
            <dd>{item.tenggat || 'Belum ditentukan'}</dd>
          </div>
        </dl>

        <div className="detail-footer-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onToggle(item.id)}
          >
            {item.selesai ? 'Tandai Belum Selesai' : 'Tandai Selesai'}
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleHapus}
          >
            Hapus Kegiatan
          </button>
        </div>
      </section>

      <section className="card" aria-labelledby="heading-form-detail">
        <h2 id="heading-form-detail" className="section-title">
          Ubah Detail &amp; Catatan Kegiatan
        </h2>
        <DetailEditForm key={item.id} item={item} onUbah={onUbah} />
      </section>
    </>
  );
}

export default TodoDetailPage;

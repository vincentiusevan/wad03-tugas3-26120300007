import { useState } from 'react';
import { validasiDataKegiatan } from '../utils/validasiKegiatan';

function TodoForm({ onTambah }) {
  const [teks, setTeks] = useState('');
  const [prioritas, setPrioritas] = useState('sedang');
  const [tenggat, setTenggat] = useState('');
  const [emailKolaborator, setEmailKolaborator] = useState('');
  const [errors, setErrors] = useState({});

  function hapusErrorField(namaField) {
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
    });

    if (!hasil.valid) {
      setErrors(hasil.errors);
      return;
    }

    onTambah({
      teks: teks.trim(),
      prioritas,
      tenggat: tenggat.trim(),
      emailKolaborator: emailKolaborator.trim(),
    });

    setTeks('');
    setPrioritas('sedang');
    setTenggat('');
    setEmailKolaborator('');
    setErrors({});
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="input-kegiatan">
            Judul Kegiatan *
          </label>
          <input
            id="input-kegiatan"
            type="text"
            className="form-input"
            value={teks}
            onChange={(e) => {
              setTeks(e.target.value);
              hapusErrorField('teks');
            }}
            placeholder="Contoh: Pelajari dokumentasi React Router (3–100 karakter)"
            aria-invalid={Boolean(errors.teks)}
            aria-describedby={errors.teks ? 'error-kegiatan' : undefined}
          />
          {errors.teks && (
            <p id="error-kegiatan" className="form-error" role="alert">
              {errors.teks}
            </p>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="input-prioritas">
            Prioritas
          </label>
          <select
            id="input-prioritas"
            className="form-select"
            value={prioritas}
            onChange={(e) => {
              setPrioritas(e.target.value);
              hapusErrorField('prioritas');
            }}
            aria-invalid={Boolean(errors.prioritas)}
            aria-describedby={errors.prioritas ? 'error-prioritas' : undefined}
          >
            <option value="rendah">Rendah</option>
            <option value="sedang">Sedang</option>
            <option value="tinggi">Tinggi</option>
          </select>
          {errors.prioritas && (
            <p id="error-prioritas" className="form-error" role="alert">
              {errors.prioritas}
            </p>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="input-tenggat">
            Tenggat Waktu (Opsional)
          </label>
          <input
            id="input-tenggat"
            type="date"
            className="form-input"
            value={tenggat}
            onChange={(e) => {
              setTenggat(e.target.value);
              hapusErrorField('tenggat');
            }}
            aria-invalid={Boolean(errors.tenggat)}
            aria-describedby={errors.tenggat ? 'error-tenggat' : undefined}
          />
          {errors.tenggat && (
            <p id="error-tenggat" className="form-error" role="alert">
              {errors.tenggat}
            </p>
          )}
        </div>

        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="input-email">
            Email Kolaborator (Opsional)
          </label>
          <input
            id="input-email"
            type="email"
            className="form-input"
            value={emailKolaborator}
            onChange={(e) => {
              setEmailKolaborator(e.target.value);
              hapusErrorField('emailKolaborator');
            }}
            placeholder="Contoh: rekan@kampus.ac.id"
            aria-invalid={Boolean(errors.emailKolaborator)}
            aria-describedby={errors.emailKolaborator ? 'error-email' : 'hint-email'}
          />
          <p id="hint-email" className="form-hint">
            Isi alamat email valid bila kegiatan dikerjakan bersama rekan.
          </p>
          {errors.emailKolaborator && (
            <p id="error-email" className="form-error" role="alert">
              {errors.emailKolaborator}
            </p>
          )}
        </div>
      </div>

      <div>
        <button type="submit" className="btn btn-primary">
          Tambah Kegiatan
        </button>
      </div>
    </form>
  );
}

export default TodoForm;

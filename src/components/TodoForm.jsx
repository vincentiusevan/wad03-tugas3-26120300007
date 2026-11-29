import { useState } from 'react';

function TodoForm({ onTambah }) {
  const [teks, setTeks] = useState('');
  const [pesanError, setPesanError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const teksBersih = teks.trim();

    if (!teksBersih) {
      setPesanError('Nama kegiatan tidak boleh kosong.');
      return;
    }

    onTambah(teksBersih);
    setTeks('');
    setPesanError('');
  }

  function handleChange(e) {
    setTeks(e.target.value);
    if (pesanError) {
      setPesanError('');
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label className="form-label" htmlFor="input-kegiatan">
        Kegiatan baru
      </label>
      <div className="form-row">
        <input
          id="input-kegiatan"
          type="text"
          className="form-input"
          value={teks}
          onChange={handleChange}
          placeholder="Contoh: Baca dokumentasi React tentang state"
          aria-invalid={pesanError ? 'true' : 'false'}
          aria-describedby={pesanError ? 'error-kegiatan' : undefined}
        />
        <button type="submit" className="btn btn-primary">
          Tambah
        </button>
      </div>
      {pesanError && (
        <p id="error-kegiatan" className="form-error" role="alert">
          {pesanError}
        </p>
      )}
    </form>
  );
}

export default TodoForm;

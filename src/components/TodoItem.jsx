import { useState } from 'react';
import { Link } from 'react-router-dom';

function TodoItem({ item, onToggle, onUbah, onHapus }) {
  const [sedangUbah, setSedangUbah] = useState(false);
  const [teksUbah, setTeksUbah] = useState(item.teks);
  const [pesanError, setPesanError] = useState('');

  const checkboxId = `todo-check-${item.id}`;
  const editInputId = `todo-edit-${item.id}`;
  const editErrorId = `todo-edit-error-${item.id}`;

  function mulaiUbah() {
    setTeksUbah(item.teks);
    setPesanError('');
    setSedangUbah(true);
  }

  function batalUbah() {
    setTeksUbah(item.teks);
    setPesanError('');
    setSedangUbah(false);
  }

  function handleSimpan(e) {
    e.preventDefault();
    const teksBersih = teksUbah.trim();

    if (!teksBersih) {
      setPesanError('Judul kegiatan wajib diisi.');
      return;
    }

    onUbah(item.id, { teks: teksBersih });
    setPesanError('');
    setSedangUbah(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      batalUbah();
    }
  }

  if (sedangUbah) {
    return (
      <li className="todo-item is-editing">
        <form className="edit-form" onSubmit={handleSimpan} noValidate>
          <label className="sr-only" htmlFor={editInputId}>
            Ubah teks kegiatan
          </label>
          <div className="edit-row">
            <input
              id={editInputId}
              type="text"
              className="form-input"
              value={teksUbah}
              onChange={(e) => {
                setTeksUbah(e.target.value);
                if (pesanError) setPesanError('');
              }}
              onKeyDown={handleKeyDown}
              aria-invalid={pesanError ? 'true' : 'false'}
              aria-describedby={pesanError ? editErrorId : undefined}
              autoFocus
            />
            <div className="todo-actions">
              <button type="submit" className="btn btn-primary btn-sm">
                Simpan
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={batalUbah}
              >
                Batal
              </button>
            </div>
          </div>
          {pesanError && (
            <p id={editErrorId} className="form-error" role="alert">
              {pesanError}
            </p>
          )}
        </form>
      </li>
    );
  }

  return (
    <li className={`todo-item ${item.selesai ? 'is-completed' : ''}`}>
      <div className="todo-main">
        <input
          id={checkboxId}
          type="checkbox"
          className="todo-checkbox"
          checked={item.selesai}
          onChange={() => onToggle(item.id)}
        />
        <div className="todo-body">
          <label htmlFor={checkboxId} className="todo-label">
            <span className="todo-text">{item.teks}</span>
            <span className={`status-badge ${item.selesai ? 'badge-done' : 'badge-active'}`}>
              {item.selesai ? 'Selesai' : 'Aktif'}
            </span>
          </label>
        </div>
      </div>

      <div className="todo-actions">
        <Link
          to={`/todos/${item.id}`}
          className="btn btn-secondary btn-sm btn-link"
          aria-label={`Lihat detail kegiatan ${item.teks}`}
        >
          Detail
        </Link>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={mulaiUbah}
          aria-label={`Ubah kegiatan ${item.teks}`}
        >
          Ubah
        </button>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={() => onHapus(item.id)}
          aria-label={`Hapus kegiatan ${item.teks}`}
        >
          Hapus
        </button>
      </div>
    </li>
  );
}

export default TodoItem;

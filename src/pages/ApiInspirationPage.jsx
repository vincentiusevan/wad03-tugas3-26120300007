import { useEffect, useState } from 'react';

const DAFTAR_SUMBER = [
  { id: 'semua', label: '10 Kegiatan Teratas', url: 'https://jsonplaceholder.typicode.com/todos?_limit=10' },
  { id: 'user-1', label: 'Kegiatan Pengguna #1', url: 'https://jsonplaceholder.typicode.com/todos?userId=1&_limit=6' },
  { id: 'user-2', label: 'Kegiatan Pengguna #2', url: 'https://jsonplaceholder.typicode.com/todos?userId=2&_limit=6' },
];

function ApiInspirationPage({ itemsLokal, onImpor }) {
  const [sumberId, setSumberId] = useState('semua');
  const [dataApi, setDataApi] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | error | success

  const sumberAktif = DAFTAR_SUMBER.find((s) => s.id === sumberId) || DAFTAR_SUMBER[0];

  useEffect(() => {
    setStatus('loading');
    fetch(sumberAktif.url)
      .then((res) => res.json())
      .then((json) => {
        setDataApi(json);
        setStatus('success');
      })
      .catch(() => {
        setStatus('error');
      });
  }, [sumberAktif.url]);

  const judulSudahAda = new Set(
    itemsLokal.map((it) => it.teks.trim().toLowerCase())
  );

  return (
    <section className="card" aria-labelledby="heading-inspirasi">
      <h2 id="heading-inspirasi" className="section-title">
        Inspirasi Kegiatan dari API Publik
      </h2>
      <p className="detail-description">
        Data di bawah diambil secara langsung dari REST API publik <code>jsonplaceholder.typicode.com/todos</code> dan dapat diimpor ke daftar kegiatan lokal Anda.
      </p>

      <div className="api-toolbar">
        <div className="form-field">
          <label className="form-label" htmlFor="select-sumber-api">
            Pilih Kategori Sumber API
          </label>
          <select
            id="select-sumber-api"
            className="form-select"
            value={sumberId}
            onChange={(e) => setSumberId(e.target.value)}
          >
            {DAFTAR_SUMBER.map((sumber) => (
              <option key={sumber.id} value={sumber.id}>
                {sumber.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === 'loading' && (
        <div className="api-status-box" role="status" aria-live="polite">
          <p className="empty-title">Memuat data kegiatan dari server...</p>
          <p className="empty-subtitle">Mohon tunggu sebentar.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="api-status-box api-status-error" role="alert">
          <p className="empty-title">Gagal memuat data dari API publik.</p>
        </div>
      )}

      {status === 'success' && (
        <ul className="api-list" aria-label="Daftar inspirasi dari API">
          {dataApi.map((itemApi) => {
            const sudahDiimpor = judulSudahAda.has(itemApi.title.trim().toLowerCase());
            return (
              <li key={itemApi.id} className="api-item">
                <div className="todo-body">
                  <span className="todo-text">{itemApi.title}</span>
                  <div className="todo-meta-row">
                    <span className={`status-badge ${itemApi.completed ? 'badge-done' : 'badge-active'}`}>
                      {itemApi.completed ? 'Selesai di API' : 'Belum Selesai di API'}
                    </span>
                    <span>API ID #{itemApi.id} · User #{itemApi.userId}</span>
                  </div>
                </div>

                <div className="todo-actions">
                  <button
                    type="button"
                    className={`btn btn-sm ${sudahDiimpor ? 'btn-secondary' : 'btn-primary'}`}
                    disabled={sudahDiimpor}
                    onClick={() =>
                      onImpor({
                        teks: itemApi.title,
                        selesai: Boolean(itemApi.completed),
                        prioritas: 'sedang',
                        catatan: `Diimpor dari JSONPlaceholder (Todo #${itemApi.id}, User #${itemApi.userId}).`,
                        sumber: 'api',
                      })
                    }
                  >
                    {sudahDiimpor ? 'Sudah Ada di Daftar' : '+ Impor ke Daftar'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default ApiInspirationPage;

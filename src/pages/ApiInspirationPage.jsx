import { useEffect, useState } from 'react';

const DAFTAR_SUMBER = [
  {
    id: 'semua',
    label: '10 Kegiatan Teratas (Semua Pengguna)',
    url: 'https://jsonplaceholder.typicode.com/todos?_limit=10',
  },
  {
    id: 'user-1',
    label: 'Kegiatan Pengguna #1',
    url: 'https://jsonplaceholder.typicode.com/todos?userId=1&_limit=6',
  },
  {
    id: 'user-2',
    label: 'Kegiatan Pengguna #2',
    url: 'https://jsonplaceholder.typicode.com/todos?userId=2&_limit=6',
  },
  {
    id: 'uji-galat',
    label: 'Simulasi Endpoint Tidak Ditemukan (Uji Galat 404)',
    url: 'https://jsonplaceholder.typicode.com/todos-tidak-ada',
  },
];

function ApiInspirationPage({ itemsLokal, onImpor }) {
  const [sumberId, setSumberId] = useState('semua');
  const [percobaanKe, setPercobaanKe] = useState(0);
  const [dataApi, setDataApi] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | error | success
  const [pesanGalat, setPesanGalat] = useState('');

  const sumberAktif =
    DAFTAR_SUMBER.find((s) => s.id === sumberId) || DAFTAR_SUMBER[0];

  function handleGantiSumber(idBaru) {
    setSumberId(idBaru);
    setStatus('loading');
    setPesanGalat('');
  }

  function handleMuatUlang() {
    setStatus('loading');
    setPesanGalat('');
    setPercobaanKe((n) => n + 1);
  }

  useEffect(() => {
    const ctrl = new AbortController();

    fetch(sumberAktif.url, { signal: ctrl.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            `Gagal memuat data dari server (HTTP ${res.status}).`
          );
        }
        return res.json();
      })
      .then((json) => {
        if (!Array.isArray(json)) {
          throw new Error('Format respons dari API tidak berupa daftar yang valid.');
        }
        setDataApi(json);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setPesanGalat(
          err.message || 'Tidak dapat terhubung ke server API publik.'
        );
        setStatus('error');
      });

    return () => ctrl.abort();
  }, [sumberAktif.url, percobaanKe]);

  const judulSudahAda = new Set(
    itemsLokal.map((it) => it.teks.trim().toLowerCase())
  );

  return (
    <section className="card" aria-labelledby="heading-inspirasi">
      <h2 id="heading-inspirasi" className="section-title">
        Inspirasi Kegiatan dari API Publik
      </h2>
      <p className="detail-description">
        Data diambil secara langsung dari REST API publik{' '}
        <code>jsonplaceholder.typicode.com</code> lengkap dengan status memuat,
        penanganan galat HTTP, dan pembatalan request otomatis (<code>AbortController</code>).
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
            onChange={(e) => handleGantiSumber(e.target.value)}
          >
            {DAFTAR_SUMBER.map((sumber) => (
              <option key={sumber.id} value={sumber.id}>
                {sumber.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={handleMuatUlang}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Memuat...' : 'Muat Ulang Data'}
        </button>
      </div>

      {status === 'loading' && (
        <div className="api-status-box" role="status" aria-live="polite">
          <p className="empty-title">Memuat data kegiatan dari server...</p>
          <p className="empty-subtitle">
            Mengambil data dari <code>{sumberAktif.url}</code>
          </p>
        </div>
      )}

      {status === 'error' && (
        <div className="api-status-box api-status-error" role="alert">
          <p className="empty-title">Terjadi Kesalahan Saat Mengambil Data</p>
          <p className="empty-subtitle">{pesanGalat}</p>
          <div className="not-found-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleMuatUlang}
            >
              Coba Lagi
            </button>
            {sumberId === 'uji-galat' && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleGantiSumber('semua')}
              >
                Kembali ke Endpoint Normal
              </button>
            )}
          </div>
        </div>
      )}

      {status === 'success' && dataApi.length === 0 && (
        <div className="empty-state" role="status">
          <p className="empty-title">Tidak ada data kegiatan pada kategori ini.</p>
        </div>
      )}

      {status === 'success' && dataApi.length > 0 && (
        <ul className="api-list" aria-label="Daftar inspirasi dari API">
          {dataApi.map((itemApi) => {
            const sudahDiimpor = judulSudahAda.has(
              itemApi.title.trim().toLowerCase()
            );
            return (
              <li key={itemApi.id} className="api-item">
                <div className="todo-body">
                  <span className="todo-text">{itemApi.title}</span>
                  <div className="todo-meta-row">
                    <span
                      className={`status-badge ${
                        itemApi.completed ? 'badge-done' : 'badge-active'
                      }`}
                    >
                      {itemApi.completed ? 'Selesai di API' : 'Aktif di API'}
                    </span>
                    <span>
                      API ID #{itemApi.id} · User #{itemApi.userId}
                    </span>
                  </div>
                </div>

                <div className="todo-actions">
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      sudahDiimpor ? 'btn-secondary' : 'btn-primary'
                    }`}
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

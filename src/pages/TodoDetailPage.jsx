import { Link, useNavigate, useParams } from 'react-router-dom';

function TodoDetailPage({ items, onToggle, onHapus }) {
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
    <section className="card" aria-labelledby="heading-detail">
      <div className="detail-top-bar">
        <Link to="/" className="back-link">
          &larr; Kembali ke Daftar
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
          <dt>Status Saat Ini</dt>
          <dd>{item.selesai ? 'Sudah selesai dikerjakan' : 'Masih aktif / belum selesai'}</dd>
        </div>
      </dl>

      <div className="detail-footer-actions">
        <button
          type="button"
          className="btn btn-primary"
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
  );
}

export default TodoDetailPage;

import { Link, useLocation } from 'react-router-dom';

function NotFoundPage() {
  const location = useLocation();

  return (
    <section className="card not-found-card" aria-labelledby="heading-404">
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <h2 id="heading-404" className="section-title">
        Halaman Tidak Ditemukan
      </h2>
      <p className="detail-description">
        Alamat <code>{location.pathname}</code> tidak tersedia di aplikasi ini. Periksa kembali URL atau kembali ke halaman utama.
      </p>
      <div className="not-found-actions">
        <Link to="/" className="btn btn-primary btn-link">
          Kembali ke Daftar Kegiatan
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;

import { useEffect, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import ApiInspirationPage from './pages/ApiInspirationPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import TodoDetailPage from './pages/TodoDetailPage';
import './App.css';

const STORAGE_KEY = 'todos';

function buatIdUnik() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalisasiItem(item) {
  return {
    id: String(item.id),
    teks: item.teks.trim(),
    selesai: Boolean(item.selesai),
    prioritas: item.prioritas || 'sedang',
    tenggat: item.tenggat || '',
    emailKolaborator: item.emailKolaborator || '',
    catatan: item.catatan || '',
    sumber: item.sumber || 'lokal',
  };
}

function muatItemsDariStorage() {
  try {
    const dataTersimpan = localStorage.getItem(STORAGE_KEY);
    if (!dataTersimpan) return [];

    const hasilParse = JSON.parse(dataTersimpan);
    if (!Array.isArray(hasilParse)) return [];

    return hasilParse
      .filter(
        (item) =>
          item &&
          typeof item.id !== 'undefined' &&
          typeof item.teks === 'string' &&
          typeof item.selesai === 'boolean'
      )
      .map(normalisasiItem);
  } catch {
    return [];
  }
}

function App() {
  // Muat state awal dari localStorage sekali saja (lazy initializer)
  const [items, setItems] = useState(muatItemsDariStorage);

  // Efek samping: simpan ke localStorage setiap kali state items berubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan jika penyimpanan browser tidak tersedia atau penuh
    }
  }, [items]);

  function tambahItem(input) {
    const data = typeof input === 'string' ? { teks: input } : input;
    const itemBaru = normalisasiItem({
      id: buatIdUnik(),
      teks: data.teks,
      selesai: Boolean(data.selesai),
      prioritas: data.prioritas || 'sedang',
      tenggat: data.tenggat || '',
      emailKolaborator: data.emailKolaborator || '',
      catatan: data.catatan || '',
      sumber: data.sumber || 'lokal',
    });
    setItems((prevItems) => [...prevItems, itemBaru]);
  }

  function toggleItem(id) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        String(item.id) === String(id) ? { ...item, selesai: !item.selesai } : item
      )
    );
  }

  function ubahItem(id, perubahan) {
    const patch = typeof perubahan === 'string' ? { teks: perubahan } : perubahan;
    setItems((prevItems) =>
      prevItems.map((item) =>
        String(item.id) === String(id) ? normalisasiItem({ ...item, ...patch }) : item
      )
    );
  }

  function hapusItem(id) {
    setItems((prevItems) =>
      prevItems.filter((item) => String(item.id) !== String(id))
    );
  }

  const jumlahAktif = items.filter((item) => !item.selesai).length;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-top">
          <div>
            <p className="eyebrow">WAD03 · Tugas 4</p>
            <h1>Daftar Kegiatan Interaktif</h1>
          </div>
        </div>
        <p className="header-subtitle">
          Aplikasi multi-halaman React dengan routing, validasi form aksesibel, dan integrasi API publik.
        </p>

        <nav className="app-nav" aria-label="Navigasi utama">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            <span>Daftar Kegiatan</span>
            <span className="nav-badge">{jumlahAktif} aktif</span>
          </NavLink>
          <NavLink
            to="/inspirasi"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            <span>Inspirasi API</span>
          </NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                items={items}
                onTambah={tambahItem}
                onToggle={toggleItem}
                onUbah={ubahItem}
                onHapus={hapusItem}
              />
            }
          />
          <Route
            path="/todos/:id"
            element={
              <TodoDetailPage
                items={items}
                onToggle={toggleItem}
                onUbah={ubahItem}
                onHapus={hapusItem}
              />
            }
          />
          <Route
            path="/inspirasi"
            element={
              <ApiInspirationPage
                itemsLokal={items}
                onImpor={tambahItem}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Dibangun dengan React, React Router &amp; Vite · Vincentius Evan Adibrata (26120300007)</p>
      </footer>
    </div>
  );
}

export default App;

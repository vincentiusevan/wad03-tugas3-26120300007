import { useEffect, useState } from 'react';
import FilterBar from './components/FilterBar';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

const STORAGE_KEY = 'todos';

function buatIdUnik() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function muatItemsDariStorage() {
  try {
    const dataTersimpan = localStorage.getItem(STORAGE_KEY);
    if (!dataTersimpan) return [];

    const hasilParse = JSON.parse(dataTersimpan);
    if (!Array.isArray(hasilParse)) return [];

    return hasilParse.filter(
      (item) =>
        item &&
        typeof item.id !== 'undefined' &&
        typeof item.teks === 'string' &&
        typeof item.selesai === 'boolean'
    );
  } catch {
    return [];
  }
}

function App() {
  // Muat state awal dari localStorage sekali saja (lazy initializer)
  const [items, setItems] = useState(muatItemsDariStorage);
  const [filter, setFilter] = useState('all');

  // Efek samping: simpan ke localStorage setiap kali state items berubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan jika penyimpanan browser tidak tersedia atau penuh
    }
  }, [items]);

  function tambahItem(teks) {
    const itemBaru = {
      id: buatIdUnik(),
      teks,
      selesai: false,
    };
    setItems((prevItems) => [...prevItems, itemBaru]);
  }

  function toggleItem(id) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, selesai: !item.selesai } : item
      )
    );
  }

  function ubahItem(id, teksBaru) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, teks: teksBaru } : item
      )
    );
  }

  function hapusItem(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  // Data turunan dihitung saat render, bukan disimpan di state terpisah
  const jumlahSelesai = items.filter((item) => item.selesai).length;
  const ringkasan = {
    semua: items.length,
    aktif: items.length - jumlahSelesai,
    selesai: jumlahSelesai,
  };

  const itemTersaring = items.filter((item) => {
    if (filter === 'active') return !item.selesai;
    if (filter === 'completed') return item.selesai;
    return true;
  });

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">WAD03 · Tugas 3</p>
        <h1>Daftar Kegiatan Interaktif</h1>
        <p className="header-subtitle">
          Kelola daftar tugas harian dengan komponen React, manajemen state immutable, dan penyimpanan localStorage.
        </p>
      </header>

      <main className="app-main">
        <section className="card" aria-labelledby="heading-tambah">
          <h2 id="heading-tambah" className="section-title">
            Tambah Kegiatan
          </h2>
          <TodoForm onTambah={tambahItem} />
        </section>

        <section className="card" aria-labelledby="heading-daftar">
          <div className="section-header">
            <h2 id="heading-daftar" className="section-title">
              Daftar Kegiatan
            </h2>
          </div>

          <FilterBar
            filter={filter}
            onChange={setFilter}
            ringkasan={ringkasan}
          />

          <TodoList
            items={itemTersaring}
            filter={filter}
            onToggle={toggleItem}
            onUbah={ubahItem}
            onHapus={hapusItem}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>Dibangun dengan React &amp; Vite · Vincentius Evan Adibrata (26120300007)</p>
      </footer>
    </div>
  );
}

export default App;

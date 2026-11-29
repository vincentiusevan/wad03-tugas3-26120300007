import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function buatIdUnik() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function App() {
  const [items, setItems] = useState([]);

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

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">WAD03 · Tugas 3</p>
        <h1>Daftar Kegiatan Interaktif</h1>
        <p className="header-subtitle">
          Kelola daftar tugas harian dengan komponen React dan manajemen state yang jelas.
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
          <h2 id="heading-daftar" className="section-title">
            Daftar Kegiatan
          </h2>
          <TodoList
            items={items}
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

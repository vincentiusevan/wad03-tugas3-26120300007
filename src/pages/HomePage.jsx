import { useSearchParams } from 'react-router-dom';
import FilterBar from '../components/FilterBar';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';

const FILTER_VALID = new Set(['all', 'active', 'completed']);

function HomePage({ items, onTambah, onToggle, onUbah, onHapus }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const filterUrl = searchParams.get('filter') || 'all';
  const filter = FILTER_VALID.has(filterUrl) ? filterUrl : 'all';

  function ubahFilter(nilaiBaru) {
    if (nilaiBaru === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ filter: nilaiBaru });
    }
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
    <>
      <section className="card" aria-labelledby="heading-tambah">
        <h2 id="heading-tambah" className="section-title">
          Tambah Kegiatan
        </h2>
        <TodoForm onTambah={onTambah} />
      </section>

      <section className="card" aria-labelledby="heading-daftar">
        <div className="section-header">
          <h2 id="heading-daftar" className="section-title">
            Daftar Kegiatan
          </h2>
        </div>

        <FilterBar
          filter={filter}
          onChange={ubahFilter}
          ringkasan={ringkasan}
        />

        <TodoList
          items={itemTersaring}
          filter={filter}
          onToggle={onToggle}
          onUbah={onUbah}
          onHapus={onHapus}
        />
      </section>
    </>
  );
}

export default HomePage;

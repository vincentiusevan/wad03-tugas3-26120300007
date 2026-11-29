const OPSI_FILTER = [
  { nilai: 'all', label: 'Semua' },
  { nilai: 'active', label: 'Aktif' },
  { nilai: 'completed', label: 'Selesai' },
];

function FilterBar({ filter, onChange, ringkasan }) {
  const jumlahPerFilter = {
    all: ringkasan.semua,
    active: ringkasan.aktif,
    completed: ringkasan.selesai,
  };

  return (
    <div className="filter-bar">
      <div className="filter-group" role="group" aria-label="Filter daftar kegiatan">
        {OPSI_FILTER.map((opsi) => {
          const aktif = filter === opsi.nilai;
          return (
            <button
              key={opsi.nilai}
              type="button"
              className={`filter-btn ${aktif ? 'is-active' : ''}`}
              aria-pressed={aktif}
              onClick={() => onChange(opsi.nilai)}
            >
              <span>{opsi.label}</span>
              <span className="filter-count">{jumlahPerFilter[opsi.nilai]}</span>
            </button>
          );
        })}
      </div>

      <p className="filter-summary" aria-live="polite">
        {ringkasan.selesai} dari {ringkasan.semua} kegiatan selesai
      </p>
    </div>
  );
}

export default FilterBar;

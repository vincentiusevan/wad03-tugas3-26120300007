import TodoItem from './TodoItem';

const PESAN_KOSONG = {
  all: {
    judul: 'Belum ada kegiatan.',
    deskripsi: 'Tambahkan kegiatan pertamamu lewat formulir di atas.',
  },
  active: {
    judul: 'Tidak ada kegiatan aktif.',
    deskripsi: 'Semua kegiatan saat ini sudah ditandai selesai atau daftar masih kosong.',
  },
  completed: {
    judul: 'Belum ada kegiatan yang selesai.',
    deskripsi: 'Centang salah satu kegiatan pada daftar untuk menandainya selesai.',
  },
};

function TodoList({ items, filter = 'all', onToggle, onUbah, onHapus }) {
  if (items.length === 0) {
    const pesan = PESAN_KOSONG[filter] || PESAN_KOSONG.all;
    return (
      <div className="empty-state" role="status">
        <p className="empty-title">{pesan.judul}</p>
        <p className="empty-subtitle">{pesan.deskripsi}</p>
      </div>
    );
  }

  return (
    <ul className="todo-list" aria-label="Daftar kegiatan">
      {items.map((item) => (
        <TodoItem
          key={item.id}
          item={item}
          onToggle={onToggle}
          onUbah={onUbah}
          onHapus={onHapus}
        />
      ))}
    </ul>
  );
}

export default TodoList;

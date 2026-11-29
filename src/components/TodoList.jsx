import TodoItem from './TodoItem';

function TodoList({ items, onToggle, onUbah, onHapus }) {
  if (items.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p className="empty-title">Belum ada kegiatan.</p>
        <p className="empty-subtitle">
          Tambahkan kegiatan pertamamu lewat formulir di atas.
        </p>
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

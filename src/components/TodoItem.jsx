function TodoItem({ item }) {
  return (
    <li className={`todo-item ${item.selesai ? 'is-completed' : ''}`}>
      <div className="todo-content">
        <span className="todo-text">{item.teks}</span>
        <span className={`status-badge ${item.selesai ? 'badge-done' : 'badge-active'}`}>
          {item.selesai ? 'Selesai' : 'Aktif'}
        </span>
      </div>
    </li>
  );
}

export default TodoItem;

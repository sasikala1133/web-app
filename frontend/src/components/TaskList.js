// src/components/TaskList.js
import React from "react";

function TaskList({ tasks, onEdit, onDelete, search, setSearch }) {
  const filtered = tasks.filter(
    t => t.title.toLowerCase().includes(search.toLowerCase()) || (t.description || "").toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <ul className="list-group">
        {filtered.map(task => (
          <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{task.title}</strong> <span className="badge bg-secondary ms-2">{task.completed ? "Done" : "Pending"}</span>
              <div className="text-muted small">{task.description}</div>
            </div>
            <div>
              <button className="btn btn-sm btn-primary me-2" onClick={() => onEdit(task)}>Edit</button>
              <button className="btn btn-sm btn-danger" onClick={() => onDelete(task.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;

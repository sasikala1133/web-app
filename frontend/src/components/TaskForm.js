// src/components/TaskForm.js
import React, { useState } from "react";

function TaskForm({ onSubmit, initial, loading }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [completed, setCompleted] = useState(initial?.completed || false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, description, completed });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="mb-2">
        <input type="text" className="form-control" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      </div>
      <div className="mb-2">
        <input type="text" className="form-control" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      </div>
      <div className="form-check mb-2">
        <input type="checkbox" className="form-check-input" id="completed" checked={completed} onChange={e => setCompleted(e.target.checked)} />
        <label className="form-check-label" htmlFor="completed">Completed</label>
      </div>
      <button type="submit" className="btn btn-success" disabled={loading}>{loading ? "Saving..." : "Save"}</button>
    </form>
  );
}

export default TaskForm;

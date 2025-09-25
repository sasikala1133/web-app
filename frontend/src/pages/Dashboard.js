// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import { getProfile, updateProfile, getTasks, createTask, updateTask, deleteTask } from "../api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Dashboard({ token, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [profileEdit, setProfileEdit] = useState(false);
  const [profileForm, setProfileForm] = useState({ username: "", email: "" });

  useEffect(() => {
    getProfile(token).then(setProfile);
    getTasks(token).then(setTasks);
  }, [token]);

  const handleAdd = async (data) => {
    setLoading(true);
    const newTask = await createTask(data, token);
    setTasks([...tasks, newTask]);
    setLoading(false);
  };

  const handleEdit = (task) => setEditing(task);

  const handleUpdate = async (data) => {
    setLoading(true);
    const updated = await updateTask(editing.id, data, token);
    setTasks(tasks.map(t => t.id === editing.id ? updated : t));
    setEditing(null);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    await deleteTask(id, token);
    setTasks(tasks.filter(t => t.id !== id));
  };

  const startProfileEdit = () => {
    setProfileForm({ username: profile.username, email: profile.email });
    setProfileEdit(true);
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    const updated = await updateProfile(profileForm, token);
    setProfile(updated);
    setProfileEdit(false);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Dashboard</h2>
        <button className="btn btn-outline-danger" onClick={onLogout}>Logout</button>
      </div>
      {profile && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>User Profile</h5>
            {profileEdit ? (
              <form onSubmit={saveProfile} className="row g-2">
                <div className="col-md-5">
                  <input type="text" className="form-control" value={profileForm.username} onChange={e => setProfileForm(f => ({ ...f, username: e.target.value }))} required />
                </div>
                <div className="col-md-5">
                  <input type="email" className="form-control" value={profileForm.email} onChange={e => setProfileForm(f => ({ ...f, email: e.target.value }))} required />
                </div>
                <div className="col-md-2">
                  <button className="btn btn-success w-100" type="submit">Save</button>
                </div>
              </form>
            ) : (
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <strong>{profile.username}</strong> <span className="text-muted">({profile.email})</span>
                </div>
                <button className="btn btn-sm btn-primary" onClick={startProfileEdit}>Edit</button>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="card mb-4">
        <div className="card-body">
          <h5>Add Task</h5>
          <TaskForm onSubmit={editing ? handleUpdate : handleAdd} initial={editing} loading={loading} />
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h5>Tasks</h5>
          <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} search={search} setSearch={setSearch} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

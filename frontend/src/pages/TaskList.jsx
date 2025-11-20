import React, { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm';
import api from '../services/api';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (payload) => {
    try {
      const res = await api.post('/tasks', payload);
      setTasks(prev => [res.data, ...prev]);
      setEditing(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Create failed');
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      const res = await api.put(`/tasks/${id}`, payload);
      setTasks(prev => prev.map(t => (t._id === id ? res.data : t)));
      setEditing(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      setError('Delete failed');
    }
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      <TaskForm onCreate={handleCreate} onUpdate={handleUpdate} editing={editing} />
      <div className="tasks">
        {tasks.length === 0 && <p>No tasks yet.</p>}
        {tasks.map(task => (
          <div className="task" key={task._id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <small>Status: {task.status}</small>
            <div className="actions">
              <button onClick={() => setEditing(task)}>Edit</button>
              <button onClick={() => handleDelete(task._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

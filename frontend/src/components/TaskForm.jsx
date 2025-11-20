import React, { useEffect, useState } from 'react';

export default function TaskForm({ onCreate, onUpdate, editing }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '');
      setDescription(editing.description || '');
      setStatus(editing.status || 'pending');
    } else {
      setTitle('');
      setDescription('');
      setStatus('pending');
    }
  }, [editing]);

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) return setError('Title is required');
    const payload = { title, description, status };
    if (editing) {
      onUpdate(editing._id, payload);
    } else {
      onCreate(payload);
    }
  };

  return (
    <form onSubmit={submit} className="task-form">
      {error && <div className="error">{error}</div>}
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <button type="submit">{editing ? 'Update Task' : 'Add Task'}</button>
    </form>
  );
}

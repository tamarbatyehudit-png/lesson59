import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

interface Group {
  group_id: number;
  group_name: string;
}

function UpdateMeeting() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [groups, setGroups] = useState<Group[]>([]);
  const [form, setForm] = useState({
    group_id: '',
    start_time: '',
    end_time: '',
    description: '',
    room: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/groups').then(res => setGroups(res.data));
    api.get(`/meetings/${id}`).then(res => {
      const m = res.data;
      setForm({
        group_id: m.group_id,
        start_time: m.start_time.slice(0, 16),
        end_time: m.end_time.slice(0, 16),
        description: m.description,
        room: m.room
      });
    });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const { group_id, start_time, end_time, description, room } = form;

    if (!group_id || !start_time || !end_time || !description || !room) {
      setError('All fields are required.');
      return;
    }

    if (new Date(start_time) >= new Date(end_time)) {
      setError('Start time must be before end time.');
      return;
    }

    try {
      await api.put(`/meetings/${id}`, { group_id, start_time, end_time, description, room });
      navigate('/meetings');
    } catch {
      setError('Failed to update meeting. Please try again.');
    }
  };

  return (
    <div className="page">
      <h1>Update Meeting</h1>
      <div className="form-card" style={{ marginTop: '1.5rem' }}>
        <form onSubmit={handleSubmit}>
          {error && <p className="error-msg">{error}</p>}

          <div className="form-group">
            <label>Team</label>
            <select name="group_id" value={form.group_id} onChange={handleChange}>
              <option value="">-- Select a team --</option>
              {groups.map(g => (
                <option key={g.group_id} value={g.group_id}>{g.group_name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Room</label>
            <input name="room" value={form.room} onChange={handleChange} placeholder="e.g. Blue Room" />
          </div>

          <div className="form-group">
            <label>Start Time</label>
            <input type="datetime-local" name="start_time" value={form.start_time} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>End Time</label>
            <input type="datetime-local" name="end_time" value={form.end_time} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button type="submit" className="btn btn-primary">Update Meeting</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/meetings')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateMeeting;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import addImg from '../assets/undraw_sharing-ideas_toje.svg';

interface Group {
  group_id: number;
  group_name: string;
}

function AddMeeting() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [form, setForm] = useState({
    group_id: '',
    start_time: '',
    end_time: '',
    description: '',
    room: ''
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/groups')
      .then((res) => setGroups(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const now = new Date();
    const start = new Date(form.start_time);
    const end = new Date(form.end_time);

    if (start < now) {
      setError('Start time cannot be in the past.');
      return;
    }

    if (start >= end) {
      setError('Start time must be earlier than end time.');
      return;
    }

    axios
      .post('http://localhost:5000/api/meetings', {
        group_id: Number(form.group_id),
        start_time: form.start_time,
        end_time: form.end_time,
        description: form.description,
        room: form.room
      })
      .then(() => {
        setSuccess(true);
        setError('');
        setForm({
          group_id: '',
          start_time: '',
          end_time: '',
          description: '',
          room: ''
        });
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to add meeting.');
      });
  };

  return (
    <div className="page">
      <div className="add-meeting-layout">
        <div className="form-card">
          <h1>Add Meeting</h1>

          {success && <p className="success-msg">Meeting added successfully.</p>}
          {error && <p className="error-msg">{error}</p>}

          <form onSubmit={handleSubmit} className="meeting-form">
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <input
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="group_id">Group</label>
              <select
                id="group_id"
                name="group_id"
                value={form.group_id}
                onChange={handleChange}
                required
              >
                <option value="">-- Select a group --</option>
                {groups.map((group) => (
                  <option key={group.group_id} value={group.group_id}>
                    {group.group_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="start_time">Start Time</label>
              <input
                id="start_time"
                name="start_time"
                type="datetime-local"
                value={form.start_time}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="end_time">End Time</label>
              <input
                id="end_time"
                name="end_time"
                type="datetime-local"
                value={form.end_time}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="room">Room</label>
              <input
                id="room"
                name="room"
                value={form.room}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">Add Meeting</button>
          </form>
        </div>

        <div className="add-meeting-img">
          <img src={addImg} alt="Sharing ideas" />
        </div>
      </div>
    </div>
  );
}

export default AddMeeting;
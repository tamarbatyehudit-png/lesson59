import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import teamImg from '../assets/undraw_team-assignment_lzot.svg';

interface Group {
  group_id: number;
  group_name: string;
}

interface Meeting {
  meeting_id: number;
  group_id: number;
  start_time: string;
  end_time: string;
  description: string;
  room: string;
}

function Meetings() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string>('');
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/groups')
      .then((res) => setGroups(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (!selectedGroup) {
      setMeetings([]);
      return;
    }

    fetchMeetings(selectedGroup);
  }, [selectedGroup]);

  const fetchMeetings = (groupId: string) => {
    axios
      .get(`http://localhost:5000/api/meetings/group/${groupId}`)
      .then((res) => setMeetings(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this meeting?');
    if (!confirmDelete) return;

    axios
      .delete(`http://localhost:5000/api/meetings/${id}`)
      .then(() => {
        fetchMeetings(selectedGroup);
      })
      .catch((err) => console.error(err));
  };

  const getDurationMinutes = (start: string, end: string) => {
    const startDate = new Date(start).getTime();
    const endDate = new Date(end).getTime();
    return Math.round((endDate - startDate) / 60000);
  };

  const getMeetingCardClass = (start: string) => {
    const now = new Date().getTime();
    const meetingStart = new Date(start).getTime();
    return meetingStart > now ? 'meeting-card future-meeting' : 'meeting-card past-meeting';
  };

  return (
    <div className="page">
      <h1>Meetings</h1>

      <select
        className="team-select"
        value={selectedGroup}
        onChange={(e) => setSelectedGroup(e.target.value)}
      >
        <option value="">-- Select a group --</option>
        {groups.map((group) => (
          <option key={group.group_id} value={group.group_id}>
            {group.group_name}
          </option>
        ))}
      </select>

      {!selectedGroup && (
        <div className="meetings-empty">
          <img src={teamImg} alt="Select a group" className="empty-illustration" />
          <p>Select a group to see its meetings.</p>
        </div>
      )}

      {selectedGroup && meetings.length === 0 && (
        <p className="text-muted">No meetings found for this group.</p>
      )}

      {meetings.length > 0 && (
        <div className="meetings-grid">
          {meetings.map((meeting) => (
            <div key={meeting.meeting_id} className={getMeetingCardClass(meeting.start_time)}>
              <div className="meeting-card-header">
                <span className="meeting-title">{meeting.description}</span>
                <span className="duration-badge">
                  {getDurationMinutes(meeting.start_time, meeting.end_time)} min
                </span>
              </div>

              <div className="meeting-meta-column">
                <span>Start: {new Date(meeting.start_time).toLocaleString()}</span>
                <span>End: {new Date(meeting.end_time).toLocaleString()}</span>
                <span>Room: {meeting.room}</span>
              </div>

              <div className="meeting-actions">
                <Link to={`/update/${meeting.meeting_id}`} className="btn btn-secondary">
                  Update
                </Link>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDelete(meeting.meeting_id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Meetings;
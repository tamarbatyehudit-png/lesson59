import { Router } from 'express';
import pool from '../db';

const router = Router();

// Get all meetings by group ID
router.get('/group/:groupId', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM meetings WHERE group_id = ?',
      [req.params.groupId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch meetings' });
  }
});

// Get one meeting by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows]: any = await pool.query(
      'SELECT * FROM meetings WHERE meeting_id = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Meeting not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch meeting' });
  }
});

// Add new meeting
router.post('/', async (req, res) => {
  try {
    const { group_id, start_time, end_time, description, room } = req.body;
    const [result]: any = await pool.query(
      'INSERT INTO meetings (group_id, start_time, end_time, description, room) VALUES (?, ?, ?, ?, ?)',
      [group_id, start_time, end_time, description, room]
    );
    res.status(201).json({ meeting_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add meeting' });
  }
});

// Update meeting
router.put('/:id', async (req, res) => {
  try {
    const { group_id, start_time, end_time, description, room } = req.body;
    await pool.query(
      'UPDATE meetings SET group_id=?, start_time=?, end_time=?, description=?, room=? WHERE meeting_id=?',
      [group_id, start_time, end_time, description, room, req.params.id]
    );
    res.json({ message: 'Meeting updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update meeting' });
  }
});

// Delete meeting
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM meetings WHERE meeting_id = ?', [req.params.id]);
    res.json({ message: 'Meeting deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete meeting' });
  }
});

export default router;
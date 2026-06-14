import { Router } from 'express';
import pool from '../db';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM `groups`');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch groups' });
  }
});

export default router;
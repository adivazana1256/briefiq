const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.use(authMiddleware);

// Get all meetings for the current user
router.get('/', (req, res) => {
  const userId = req.user.userId;

  db.all(
    'SELECT id, title, created_at FROM meetings WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
    (err, meetings) => {
      if (err) {
        console.error('DB error fetching meetings:', err.message);
        return res.status(500).json({ error: 'Failed to fetch meetings' });
      }
      res.json(meetings || []);
    }
  );
});

// Get a single meeting by ID
router.get('/:id', (req, res) => {
  const userId = req.user.userId;
  const meetingId = req.params.id;

  db.get(
    'SELECT * FROM meetings WHERE id = ? AND user_id = ?',
    [meetingId, userId],
    (err, meeting) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch meeting' });
      }
      if (!meeting) {
        return res.status(404).json({ error: 'Meeting not found' });
      }
      res.json(meeting);
    }
  );
});

// Create a new meeting
router.post('/', (req, res) => {
  const userId = req.user.userId;
  const { title, transcript, summary, actionItems, decisions, followUpEmail } = req.body;

  if (!title || !transcript) {
    return res.status(400).json({ error: 'Title and transcript are required' });
  }

  db.run(
    `INSERT INTO meetings (user_id, title, transcript, summary, action_items, decisions, follow_up_email)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [userId, title, transcript, summary, actionItems, decisions, followUpEmail],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create meeting' });
      }
      res.status(201).json({
        message: 'Meeting created successfully',
        meetingId: this.lastID
      });
    }
  );
});

// Delete a meeting
router.delete('/:id', (req, res) => {
  const userId = req.user.userId;
  const meetingId = req.params.id;

  db.run(
    'DELETE FROM meetings WHERE id = ? AND user_id = ?',
    [meetingId, userId],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to delete meeting' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Meeting not found' });
      }
      res.json({ message: 'Meeting deleted successfully' });
    }
  );
});

module.exports = router;

const express = require('express');
const db = require('../config/db'); // CORRECT
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all loans for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [loans] = await db.query(
      'SELECT * FROM loans WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.userId]
    );
    res.json(loans);
  } catch (error) {
    console.error('Get loans error:', error);
    res.status(500).json({ message: 'Failed to fetch loans' });
  }
});

// Create loan
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, amount, interest_rate, tenure_months, start_date, monthly_emi, total_interest, total_amount } = req.body;

    const [result] = await db.query(
      'INSERT INTO loans (user_id, name, amount, interest_rate, tenure_months, start_date, monthly_emi, total_interest, total_amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [req.user.userId, name, amount, interest_rate, tenure_months, start_date, monthly_emi, total_interest, total_amount]
    );

    res.status(201).json({
      id: result.insertId,
      message: 'Loan created successfully'
    });
  } catch (error) {
    console.error('Create loan error:', error);
    res.status(500).json({ message: 'Failed to create loan' });
  }
});

// Delete loan
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await db.query(
      'DELETE FROM loans WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.userId]
    );
    res.json({ message: 'Loan deleted successfully' });
  } catch (error) {
    console.error('Delete loan error:', error);
    res.status(500).json({ message: 'Failed to delete loan' });
  }
});

module.exports = router;
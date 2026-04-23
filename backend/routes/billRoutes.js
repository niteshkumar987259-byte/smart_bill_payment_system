const express = require('express');
const { getBills, createBill, payBill } = require('../controllers/billController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(protect, getBills).post(protect, createBill);
router.route('/:id/pay').put(protect, payBill);

module.exports = router;

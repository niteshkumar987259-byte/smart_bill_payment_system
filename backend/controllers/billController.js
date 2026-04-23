const Bill = require('../models/Bill');

// @desc    Get all bills for logged in user
// @route   GET /api/bills
// @access  Private
const getBills = async (req, res) => {
  try {
    const bills = await Bill.find({ user: req.user._id }).sort({ dueDate: 1 });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new bill
// @route   POST /api/bills
// @access  Private
const createBill = async (req, res) => {
  const { title, type, amount, dueDate, providerName, autoPay } = req.body;

  try {
    const bill = new Bill({
      user: req.user._id,
      title,
      type,
      amount,
      dueDate,
      providerName,
      autoPay: autoPay || false,
    });

    const createdBill = await bill.save();
    res.status(201).json(createdBill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Pay a bill (Simulated)
// @route   PUT /api/bills/:id/pay
// @access  Private
const payBill = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);

    if (bill) {
      if (bill.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      bill.status = 'Paid';
      bill.paymentDate = Date.now();
      const updatedBill = await bill.save();
      res.json(updatedBill);
    } else {
      res.status(404).json({ message: 'Bill not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBills, createBill, payBill };

const mongoose = require('mongoose');

const billSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    type: { type: String, required: true }, // electricity, water, internet, etc.
    amount: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    providerName: { type: String, required: true },
    status: { type: String, enum: ['Paid', 'Unpaid', 'Overdue'], default: 'Unpaid' },
    autoPay: { type: Boolean, default: false },
    paymentDate: { type: Date },
  },
  { timestamps: true }
);

const Bill = mongoose.model('Bill', billSchema);
module.exports = Bill;

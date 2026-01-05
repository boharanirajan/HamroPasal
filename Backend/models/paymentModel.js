const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  pidx: String,
  transactionId: String,
  status: {
    type: String,
     enum: ["initiated", "Completed", "failed", "canceled"],
    default: "initiated",
  },
  method: {
    type: String,
    enum: ["khalti"],
    default: "khalti",
  },
  khaltiResponse: Object,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Payment", paymentSchema);

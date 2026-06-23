const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true
  },

  totalAmount: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    default: "Pending"
  }
});

module.exports = mongoose.model("Order", OrderSchema);
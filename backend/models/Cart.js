const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true
  },

  productId: {
    type: String,
    required: true
  },

  quantity: {
    type: Number,
    default: 1
  }
});

module.exports = mongoose.model("Cart", CartSchema);
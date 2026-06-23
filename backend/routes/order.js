const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// Place Order
router.post("/orders", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();

    res.json({
      message: "Order Placed Successfully"
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

// Get Orders
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;
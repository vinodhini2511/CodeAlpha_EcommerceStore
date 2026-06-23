const express = require("express");
const Cart = require("../models/Cart");

const router = express.Router();

router.post("/cart", async (req, res) => {
  try {
    const cartItem = new Cart(req.body);
    await cartItem.save();

    res.json({
      message: "Added To Cart"
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

router.get("/cart", async (req, res) => {
  try {
    const items = await Cart.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});
router.delete("/cart/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Item Removed"
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});
module.exports = router;
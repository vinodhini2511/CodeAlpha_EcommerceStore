const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// Add Product
router.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.json({
      message: "Product Added Successfully"
    });
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

// Get All Products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;
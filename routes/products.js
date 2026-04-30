const express = require("express");
const Product = require("../models/product");

const router = express.Router();

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect("/login");
}

// Index - list all products
router.get("/", isLoggedIn, async (req, res) => {
  const products = await Product.find({});
  res.render("products/index", { products });
});

// New product form
router.get("/new", isLoggedIn, (req, res) => {
  res.render("products/new");
});

// Create product
router.post("/", isLoggedIn, async (req, res) => {
  const { productName, price, description } = req.body;
  await Product.create({ productName, price, description });
  res.redirect("/products");
});

// Show single product - /products/:id
router.get("/:id", isLoggedIn, async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).send("Product not found");
  res.render("products/show", { product });
});

// Edit form - /products/:id/edit
router.get("/:id/edit", isLoggedIn, async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).send("Product not found");
  res.render("products/edit", { product });
});

// Update product (PUT via POST override)
router.post("/:id/edit", isLoggedIn, async (req, res) => {
  const { price, description } = req.body;
  // productName is NOT updated per assignment rules
  await Product.findByIdAndUpdate(req.params.id, { price, description });
  res.redirect(`/products/${req.params.id}`);
});

module.exports = router;

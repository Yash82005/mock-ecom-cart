const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const mongoose = require("mongoose");
const CartItem = require("./models/CartItem");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect MongoDB
mongoose.connect(
  //  "mongodb+srv://ytomar82005_db_user:YASHTOMAR@cluster0.l0ujcm3.mongodb.net/ecomDB",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ DB Error:", err));

// ✅ MOCK PRODUCTS API (Still static for now)
const products = [
  { id: "1", name: "Nike Air Shoes", price: 50 },
  { id: "2", name: "Adidas Classic Tee", price: 20 },
  { id: "3", name: "Apple Watch Series 8", price: 400 }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("Backend working!");
});

// ✅ GET CART FROM DB
app.get("/api/cart", async (req, res) => {
  const cart = await CartItem.find();
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  res.json({ cart, total });
});

// ✅ ADD TO CART IN DB
app.post("/api/cart", async (req, res) => {
  const { productId, qty } = req.body;
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const existingItem = await CartItem.findOne({ productId });

  if (existingItem) {
    existingItem.qty += qty;
    await existingItem.save();
  } else {
    await CartItem.create({
      productId,
      name: product.name,
      price: product.price,
      qty
    });
  }

  res.json({ message: "✅ Added to cart" });
});

// ✅ REMOVE FROM DB CART
app.delete("/api/cart/:id", async (req, res) => {
  const item = await CartItem.findById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  if (item.qty > 1) {
    item.qty -= 1;
    await item.save();
    return res.json({ message: "➖ Quantity decreased", qty: item.qty });
  } else {
    await CartItem.findByIdAndDelete(req.params.id);
    return res.json({ message: "🗑️ Item removed completely" });
  }
});


// ✅ CHECKOUT & CLEAR DB CART
app.post("/api/checkout", async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name & Email required!" });
  }

  const cart = await CartItem.find();
  if (cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty!" });
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const receipt = {
    id: uuidv4(),
    name,
    email,
    total,
    timestamp: new Date().toISOString(),
    items: cart,
  };

  // ✅ Clear after checkout
  await CartItem.deleteMany({});

  res.json({ message: "Checkout successful!", receipt });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running: http://localhost:${PORT}`));

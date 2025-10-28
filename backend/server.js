const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Mock Product Data
const products = [
 { id: "1", name: "Nike Air Shoes", price: 50 },
{ id: "2", name: "Adidas Classic Tee", price: 20 },
{ id: "3", name: "Apple Watch Series 8", price: 400 }
];

// ✅ GET Products Route
app.get("/api/products", (req, res) => {
  res.json(products);
});

// ✅ Server Test Route
app.get("/", (req, res) => {
  res.send("Backend working!");
});
// ✅ In-memory cart
let cart = [];

// ✅ GET Cart
app.get("/api/cart", (req, res) => {
  let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  res.json({ cart, total });
});

// ✅ Add To Cart
app.post("/api/cart", (req, res) => {
  const { productId, qty } = req.body;
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const existing = cart.find((item) => item.id === productId);
  
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }

  res.json({ message: "Added to cart", cart });
});

// ✅ Remove From Cart
app.delete("/api/cart/:id", (req, res) => {
  const id = req.params.id;
  cart = cart.filter((item) => item.id !== id);
  res.json({ message: "Item removed", cart });
});


// ✅ Checkout Route
app.post("/api/checkout", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name & Email required!" });
  }

  if (cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty!" });
  }

  let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const receipt = {
    id: uuidv4(),
    name,
    email,
    total,
    timestamp: new Date().toISOString(),
    items: cart,
  };

  cart = []; // ✅ Clear cart after checkout

  res.json({ message: "Checkout successful!", receipt });
});



const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

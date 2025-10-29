const mongoose = require("mongoose");

const CartItemSchema = new mongoose.Schema({
  productId: String,
  name: String,
  price: Number,
  qty: Number,
}, { timestamps: true }); // ✅ Enables createdAt & updatedAt

module.exports = mongoose.model("CartItem", CartItemSchema);

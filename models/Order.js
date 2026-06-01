import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: String,
  title: String,
  price: Number,
  quantity: Number,
  image: String,
  category: String,
});

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  apartment: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  items: { type: [orderItemSchema], required: true },
  total: { type: Number, required: true },
  status: { type: String, default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Order || mongoose.model("Order", orderSchema);

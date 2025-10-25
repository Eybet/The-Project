const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [{
    productId: String,
    quantity: Number,
    price: Number
  }],
  total: Number,
  shippingAddress: {
    fullName: String,
    address: String,  
    city: String,     
    country: String   
  },
  status: {
    type: String,
    default: "pending"
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model("Order", orderSchema);
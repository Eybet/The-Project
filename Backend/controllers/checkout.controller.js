const Order = require("../models/order.model");
const Cart = require("../models/cart.model");

const checkout = async (req, res) => {
  try {
    const { fullName, address, city, country } = req.body;

    
    if (!fullName || !address || !city || !country) {
      return res.status(400).json("All fields are required");
    }

    
    const cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json("Cart is empty");
    }

    
    const total = cart.items.length * 999; 

    
    const order = new Order({
      userId: req.user.id,
      items: cart.items,
      total: total,
      shippingAddress: {
        fullName,
        address,
        city, 
        country
      }
    });

    const savedOrder = await order.save();

    
    await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: [] }
    );

    res.status(201).json({
      message: "Order created successfully",
      order: savedOrder
    });

  } catch (err) {
    res.status(500).json(err.message);
  }
};


const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

module.exports = { checkout, getOrders };
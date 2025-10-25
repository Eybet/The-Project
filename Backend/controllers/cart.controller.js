const Cart = require("../models/cart.model");


const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart) {
      return res.status(200).json({ items: [] });
    }
    
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


const addToCart = async (req, res) => {
  const { productId } = req.body;
  
  try {
    let cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart) {
      cart = new Cart({ 
        userId: req.user.id, 
        items: [] 
      });
    }
    

    const existingItem = cart.items.find(item => 
      item.productId === productId
    );
    
    if (existingItem) {
      return res.status(400).json("Product already in cart");
    }
    
    
    cart.items.push({
      productId: productId,
      quantity: 1
    });
    
    const savedCart = await cart.save();
    res.status(200).json(savedCart);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


const removeFromCart = async (req, res) => {
  const { productId } = req.params;
  
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart) {
      return res.status(404).json("Cart not found");
    }
    
    
    cart.items = cart.items.filter(item => item.productId !== productId);
    
    const savedCart = await cart.save();
    res.status(200).json(savedCart);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart) {
      return res.status(404).json("Cart not found");
    }
    
    cart.items = [];
    const savedCart = await cart.save();
    
    res.status(200).json(savedCart);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  clearCart
};
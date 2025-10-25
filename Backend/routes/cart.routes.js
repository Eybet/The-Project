const router = require("express").Router();
const { 
  getCart, 
  addToCart, 
  removeFromCart, 
  clearCart 
} = require("../controllers/cart.controller");
const { verifyToken } = require("../middleware/token");

router.use(verifyToken);

router.get("/", getCart);
router.post("/add", addToCart);
router.delete("/remove/:productId", removeFromCart);
router.delete("/clear", clearCart);

module.exports = router;
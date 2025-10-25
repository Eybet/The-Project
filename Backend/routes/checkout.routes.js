const router = require("express").Router();
const { checkout, getOrders } = require("../controllers/checkout.controller");
const { verifyToken } = require("../middleware/token");

router.use(verifyToken);

router.post("/", checkout);
router.get("/", getOrders);

module.exports = router;
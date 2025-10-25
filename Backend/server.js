const express = require("express");
const connectDB = require("./db/db");
const app = express();
const userRoute = require("./routes/user.routes");
const cartRoute = require("./routes/cart.routes");
const cors = require("cors");

app.use(cors()); 
// {
//   origin: "http://localhost:5173" , 
//   credentials: true
// }

app.use(express.json());
require("dotenv").config();

connectDB();

const port = process.env.PORT || 5050;

app.use("/api/v1/user/", userRoute);
app.use("/api/v1/cart/", cartRoute); 
const checkoutRoute = require("./routes/checkout.routes");

app.use("/api/v1/checkout", checkoutRoute);

app.listen(port, () => {
  console.log("server is running on http://localhost:" + port);
});

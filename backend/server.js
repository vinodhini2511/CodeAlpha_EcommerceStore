const registerRoute = require("./routes/register");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const loginRoute = require("./routes/login");
const productRoute = require("./routes/product");
const cartRoute = require("./routes/cart");
const orderRoute = require("./routes/order");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", registerRoute);
app.use("/api", loginRoute);
app.use("/api", productRoute);
app.use("/api", cartRoute);
app.use("/api", orderRoute);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.get("/", (req, res) => {
    res.send("E-commerce Server Running");
});

app.listen(5002, () => {
    console.log("Server running on port 5002");
});
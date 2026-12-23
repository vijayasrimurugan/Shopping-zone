const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");
const path = require("path");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config({ path: path.join(__dirname, ".env") });
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch((e)=>console.log("MongoDB Error:", e));

const Product = mongoose.model("Product", {
name: String, category: String, price: Number, discountPrice: Number, offerPercentage: Number, ratings: Number, ratingUsers: Number, img: String, desc: String, stock: Number
});

app.post("/add-product", async (req, res) => {
const p = new Product(req.body);
await p.save();
res.send("Added");
});

app.get("/products", async (req, res) => {
res.send(await Product.find());
});

app.listen(PORT, ()=>console.log("Server Running on " + PORT));
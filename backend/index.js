const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const dns=require('dns')

dotenv.config()
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('connected to db')
  })
  .catch(err => console.log(err))

const ProductSchema = {
  name: String,
  Category: String,
  price: String,
  discountedPrice: String,
  offerPercentage: String,
  ratings: Number,
  ratingUsers: Number,
  image: String,
  description: String,
  stock: String
}

const Product = mongoose.model('Product', ProductSchema)

app.post('/addProducts', async (req, res) => {
  const Prod = await Product.create(req.body)
  res.json({ success: true })
})

app.listen(process.env.PORT, '0.0.0.0', () => {
  console.log('server running')
})
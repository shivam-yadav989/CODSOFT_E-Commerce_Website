const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // ./db nahi, ./config/db hona chahiye
const Product = require('./models/Product');
const cors = require('cors');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Sabhi products lane ke liye route
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
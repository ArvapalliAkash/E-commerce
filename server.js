const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Sample product data
let products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "High-quality wireless headphones with noise cancellation",
    category: "Electronics",
    stock: 50
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Advanced smartwatch with health tracking features",
    category: "Electronics",
    stock: 30
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Comfortable running shoes for all terrains",
    category: "Sports",
    stock: 25
  },
  {
    id: 4,
    name: "Coffee Maker",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    description: "Automatic coffee maker for perfect morning coffee",
    category: "Home",
    stock: 15
  },
  {
    id: 5,
    name: "Backpack",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Durable backpack for travel and daily use",
    category: "Accessories",
    stock: 40
  },
  {
    id: 6,
    name: "Laptop Stand",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    description: "Adjustable laptop stand for better ergonomics",
    category: "Electronics",
    stock: 20
  }
];

// In-memory cart storage (in production, use a database)
let carts = {};

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
  const category = req.params.category;
  const filteredProducts = products.filter(p => 
    p.category.toLowerCase() === category.toLowerCase()
  );
  res.json(filteredProducts);
});

// Add to cart
app.post('/api/cart/add', (req, res) => {
  const { productId, quantity, sessionId } = req.body;
  
  if (!sessionId) {
    return res.status(400).json({ error: 'Session ID is required' });
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  if (!carts[sessionId]) {
    carts[sessionId] = [];
  }

  const existingItem = carts[sessionId].find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity || 1;
  } else {
    carts[sessionId].push({
      productId,
      quantity: quantity || 1,
      product: product
    });
  }

  res.json({ success: true, cart: carts[sessionId] });
});

// Get cart
app.get('/api/cart/:sessionId', (req, res) => {
  const sessionId = req.params.sessionId;
  const cart = carts[sessionId] || [];
  res.json(cart);
});

// Update cart item quantity
app.put('/api/cart/update', (req, res) => {
  const { productId, quantity, sessionId } = req.body;
  
  if (!carts[sessionId]) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  const item = carts[sessionId].find(item => item.productId === productId);
  if (!item) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  if (quantity <= 0) {
    carts[sessionId] = carts[sessionId].filter(item => item.productId !== productId);
  } else {
    item.quantity = quantity;
  }

  res.json({ success: true, cart: carts[sessionId] });
});

// Remove from cart
app.delete('/api/cart/remove', (req, res) => {
  const { productId, sessionId } = req.body;
  
  if (!carts[sessionId]) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  carts[sessionId] = carts[sessionId].filter(item => item.productId !== productId);
  res.json({ success: true, cart: carts[sessionId] });
});

// Clear cart
app.delete('/api/cart/clear/:sessionId', (req, res) => {
  const sessionId = req.params.sessionId;
  carts[sessionId] = [];
  res.json({ success: true });
});

// Place order
app.post('/api/orders', (req, res) => {
  const { sessionId, customerInfo } = req.body;
  
  if (!carts[sessionId] || carts[sessionId].length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const order = {
    id: uuidv4(),
    items: [...carts[sessionId]],
    customerInfo,
    total: carts[sessionId].reduce((sum, item) => 
      sum + (item.product.price * item.quantity), 0
    ),
    date: new Date().toISOString()
  };

  // Clear cart after order
  carts[sessionId] = [];

  res.json({ success: true, order });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

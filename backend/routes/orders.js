const express = require('express');
const router = express.Router();
const { products, orders, users } = require('../data');

// Get all orders (Supplier/Admin view)
router.get('/', (req, res) => {
  res.json(orders);
});

// Create a new order
router.post('/', (req, res) => {
  const { productId, quantity, shippingMethod } = req.body;
  
  const product = products.find(p => p.id === parseInt(productId));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  // Calculate costs
  const baseCost = product.price * quantity;
  let shippingCost = 0;
  
  if (shippingMethod === 'fast') {
    shippingCost = baseCost * 0.15 + 5000; // Fast delivery is expensive
  } else {
    shippingCost = baseCost * 0.05 + 1000; // Slow delivery is cheaper
  }

  const totalCost = baseCost + shippingCost;
  
  const orderId = 'ORD-' + Date.now().toString().slice(-6);
  const trackingId = 'TRK-' + Math.random().toString(36).substring(2, 10).toUpperCase();

  const newOrder = {
    id: orderId,
    product,
    quantity,
    shippingMethod,
    baseCost,
    shippingCost,
    totalCost,
    trackingId,
    status: 'Processing',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);

  res.status(201).json({
    message: 'Order placed successfully',
    order: newOrder
  });
});

// Get order details
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(order);
});

// Update order route (Supplier)
router.put('/:id/route', (req, res) => {
  const { customRoute } = req.body; // Array of port names
  const order = orders.find(o => o.id === req.params.id);
  
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  order.customRoute = customRoute;
  order.status = 'Dispatched';
  
  res.json({ message: 'Route updated successfully', order });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { orders } = require('../data');

router.get('/', (req, res) => {
  // Return mocked spending and CO2 data for charts
  const spendingData = [
    { name: 'Jan', spend: 4000, co2: 2400 },
    { name: 'Feb', spend: 3000, co2: 1398 },
    { name: 'Mar', spend: 2000, co2: 9800 },
    { name: 'Apr', spend: 2780, co2: 3908 },
    { name: 'May', spend: 1890, co2: 4800 },
    { name: 'Jun', spend: 2390, co2: 3800 },
  ];

  // Include actual live order data
  let currentSpend = 0;
  let currentCo2 = 0;
  orders.forEach(o => {
    currentSpend += o.totalCost;
    currentCo2 += o.shippingMethod === 'fast' ? o.quantity * 50 : o.quantity * 10;
  });

  if (orders.length > 0) {
    spendingData.push({ name: 'Current', spend: currentSpend, co2: currentCo2 });
  }

  res.json({
    trends: spendingData,
    totalOrders: orders.length,
    activeShipments: orders.filter(o => o.status !== 'Delivered').length
  });
});

module.exports = router;

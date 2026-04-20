const express = require('express');
const router = express.Router();
const { orders, fastPorts, slowPorts, allPorts } = require('../data');

// Get tracking details
router.get('/:trackingId', (req, res) => {
  const { trackingId } = req.params;
  const order = orders.find(o => o.trackingId === trackingId);
  
  if (!order) {
    return res.status(404).json({ message: 'Tracking ID not found' });
  }

  // Determine transport type and ports based on shipping method or custom route
  const isFast = order.shippingMethod === 'fast';
  const transportMethod = isFast ? 'Air / High-Speed Train' : 'Cargo Ship / Heavy Truck';
  
  let ports = isFast ? fastPorts : slowPorts;
  if (order.customRoute && order.customRoute.length > 0) {
    ports = order.customRoute.map(portName => 
      allPorts.find(p => p.name === portName) || { name: portName, coords: [0,0] }
    );
  }
  
  // Calculate simulated progress based on time elapsed since order creation
  const createdTime = new Date(order.createdAt).getTime();
  const currentTime = Date.now();
  const elapsedMs = currentTime - createdTime;
  
  // We'll simulate that every 15 seconds it moves to the next port for demonstration purposes
  const timePerPort = 15000; 
  let currentPortIndex = Math.floor(elapsedMs / timePerPort);
  
  let status = 'In Transit';
  if (currentPortIndex >= ports.length) {
    currentPortIndex = ports.length - 1;
    status = 'Delivered';
  }

  // Create timeline of events
  const timeline = ports.map((port, index) => {
    let portStatus = 'Pending';
    if (index < currentPortIndex) portStatus = 'Completed';
    else if (index === currentPortIndex && status !== 'Delivered') portStatus = 'Current Location';
    else if (index === currentPortIndex && status === 'Delivered') portStatus = 'Completed';
    
    return {
      portName: port.name,
      coords: port.coords,
      status: portStatus,
      timestamp: new Date(createdTime + (index * timePerPort)).toISOString()
    };
  });

  res.json({
    trackingId: order.trackingId,
    orderId: order.id,
    shippingMethod: order.shippingMethod,
    transportMethod: transportMethod,
    status: status,
    currentLocation: ports[currentPortIndex].name,
    currentCoords: ports[currentPortIndex].coords,
    timeline: timeline
  });
});

module.exports = router;

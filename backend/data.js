// In-memory data store for the backend

const products = [
  {
    id: 1,
    name: 'Industrial Generator X-100',
    description: 'Heavy duty generator for industrial facilities. Provides 100kW of continuous power.',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    stock: 12
  },
  {
    id: 2,
    name: 'Precision CNC Lathe Machine',
    description: 'High-precision turning center for manufacturing. Includes automated tool changer.',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1565439399225-832145558197?auto=format&fit=crop&w=600&q=80',
    stock: 5
  },
  {
    id: 3,
    name: 'Bulk Lithium-Ion Battery Pack',
    description: 'Pallet of 50 high-capacity lithium-ion battery modules for electric vehicle assembly.',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1620055106197-0b191b5c469b?auto=format&fit=crop&w=600&q=80',
    stock: 8
  },
  {
    id: 4,
    name: 'Smart Factory Conveyor Belt System',
    description: 'Modular conveyor system with IoT sensors for real-time tracking.',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80',
    stock: 20
  }
];

const bcrypt = require('bcryptjs');

const users = [
  { id: 'u1', username: 'customer', password: bcrypt.hashSync(process.env.CUSTOMER_PASSWORD || 'password', 10), role: 'customer', name: 'Acme Corp' },
  { id: 's1', username: 'supplier', password: bcrypt.hashSync(process.env.SUPPLIER_PASSWORD || 'password', 10), role: 'supplier', name: 'Global Machinery' }
];

const orders = [];

// Ports logic
const fastPorts = [
  { name: 'New York (Air)', coords: [40.7128, -74.0060] },
  { name: 'London Heathrow (Air)', coords: [51.4700, -0.4543] },
  { name: 'Frankfurt (Train)', coords: [50.1109, 8.6821] },
  { name: 'Beijing (Air)', coords: [39.9042, 116.4074] }
];

const slowPorts = [
  { name: 'Port of Shanghai (Ship)', coords: [31.2304, 121.4737] },
  { name: 'Port of Rotterdam (Ship)', coords: [51.9225, 4.4791] },
  { name: 'Port of Los Angeles (Ship)', coords: [33.7292, -118.2620] },
  { name: 'Hamburg Port (Truck)', coords: [53.5511, 9.9937] }
];

const allPorts = [
  ...fastPorts,
  ...slowPorts,
  { name: 'Dubai Jebel Ali (Ship)', coords: [25.0112, 55.0611] },
  { name: 'Singapore Port (Ship)', coords: [1.2762, 103.8014] },
  { name: 'Tokyo Port (Ship)', coords: [35.6191, 139.7791] },
  { name: 'Mumbai JNPT (Ship)', coords: [18.9498, 72.9511] }
];

module.exports = {
  products,
  orders,
  users,
  fastPorts,
  slowPorts,
  allPorts
};

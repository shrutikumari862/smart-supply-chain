import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Save, X, Map, Package, ShoppingCart, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SupplierDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const [activeTab, setActiveTab] = useState('inventory');
  
  // Inventory State
  const [products, setProducts] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', description: '', image: '', stock: '' });

  // Orders State
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [customRoute, setCustomRoute] = useState([]);
  const [availablePorts, setAvailablePorts] = useState([]);

  useEffect(() => {
    if (!user || user.role !== 'supplier') {
      navigate('/auth');
      return;
    }
    fetchProducts();
    fetchOrders();
    fetchPorts();
  }, [user, navigate]);

  const fetchProducts = async () => {
    const res = await fetch('https://smart-supply-chain-mgg1.onrender.com/api/products');
    const data = await res.json();
    setProducts(data);
  };

  const fetchOrders = async () => {
    const res = await fetch('https://smart-supply-chain-mgg1.onrender.com/api/orders');
    const data = await res.json();
    setOrders(data);
  };

  const fetchPorts = async () => {
    const ports = [
      'New York (Air)', 'London Heathrow (Air)', 'Frankfurt (Train)', 'Beijing (Air)',
      'Port of Shanghai (Ship)', 'Port of Rotterdam (Ship)', 'Port of Los Angeles (Ship)', 'Hamburg Port (Truck)',
      'Dubai Jebel Ali (Ship)', 'Singapore Port (Ship)', 'Tokyo Port (Ship)', 'Mumbai JNPT (Ship)'
    ];
    setAvailablePorts(ports);
  };

  const handleSaveProduct = async () => {
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `https://smart-supply-chain-mgg1.onrender.com/api/products/${editingId}` : 'https://smart-supply-chain-mgg1.onrender.com/api/products';
    
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, price: Number(formData.price), stock: Number(formData.stock) })
    });
    
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', price: '', description: '', image: '', stock: '' });
    fetchProducts();
  };

  const handleDeleteProduct = async (id) => {
    await fetch(`https://smart-supply-chain-mgg1.onrender.com/api/products/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  const handleUpdateRoute = async () => {
    if (!selectedOrder) return;
    
    await fetch(`https://smart-supply-chain-mgg1.onrender.com/api/orders/${selectedOrder.id}/route`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customRoute })
    });
    
    setSelectedOrder(null);
    setCustomRoute([]);
    fetchOrders();
  };

  const togglePort = (port) => {
    if (customRoute.includes(port)) {
      setCustomRoute(customRoute.filter(p => p !== port));
    } else {
      setCustomRoute([...customRoute, port]);
    }
  };

  if (!user) return null;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="mb-1">{t('supplierPortal')}</h1>
          <p className="text-muted">Command center for {user.name}</p>
        </div>
        <button className="btn btn-outline" onClick={() => { logout(); navigate('/'); }}>{t('logout')}</button>
      </div>

      <div className="flex gap-4 mb-6">
        <button 
          className={`btn ${activeTab === 'inventory' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('inventory')}
        >
          <Package size={18} /> {t('inventoryMgmt')}
        </button>
        <button 
          className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('orders')}
        >
          <ShoppingCart size={18} /> {t('orderDispatch')}
        </button>
      </div>

      {activeTab === 'inventory' ? (
        <>
          <div className="flex justify-between mb-4">
            <h2 style={{ fontSize: '1.5rem' }}>{t('products')}</h2>
            {!isAdding && <button className="btn btn-primary" onClick={() => setIsAdding(true)}><Plus size={18} /> {t('addProduct')}</button>}
          </div>

          {isAdding && (
            <div className="glass-panel mb-4 animate-fade-in" style={{ padding: '2rem', border: '1px solid var(--accent)' }}>
              <h3 className="mb-4">{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="input-group">
                  <label>Product Name</label>
                  <input type="text" className="input-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Image URL</label>
                  <input type="text" className="input-control" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Price (USD)</label>
                  <input type="number" className="input-control" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Stock Quantity</label>
                  <input type="number" className="input-control" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
                </div>
                <div className="input-group" style={{ gridColumn: 'span 2' }}>
                  <label>Description</label>
                  <textarea className="input-control" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="3"></textarea>
                </div>
              </div>
              <div className="flex gap-2 mt-2">
                <button className="btn btn-accent" onClick={handleSaveProduct}><Save size={18}/> Save Product</button>
                <button className="btn btn-outline" onClick={() => { setIsAdding(false); setEditingId(null); }}><X size={18}/> Cancel</button>
              </div>
            </div>
          )}

          <div className="glass-panel" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)' }}>
                  <th style={{ padding: '1rem' }}>{t('products')}</th>
                  <th style={{ padding: '1rem' }}>Price</th>
                  <th style={{ padding: '1rem' }}>Stock</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '1rem' }}>
                      <div className="flex items-center gap-4">
                        <img src={p.image} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                        <div>
                          <div style={{ fontWeight: '600' }}>{p.name}</div>
                          <div className="text-muted" style={{ fontSize: '0.85rem' }}>{p.description.substring(0, 50)}...</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>${p.price.toLocaleString()}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ color: p.stock < 10 ? 'var(--danger)' : 'var(--text-main)' }}>{p.stock} units</span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div className="flex justify-end gap-2">
                        <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => { setEditingId(p.id); setFormData(p); setIsAdding(true); }}><Edit2 size={16} /></button>
                        <button className="btn btn-outline" style={{ padding: '0.5rem', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => handleDeleteProduct(p.id)}><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-between mb-4">
            <h2 style={{ fontSize: '1.5rem' }}>{t('incomingOrders')}</h2>
          </div>

          {selectedOrder && (
            <div className="glass-panel mb-4 animate-fade-in" style={{ padding: '2rem', border: '1px solid var(--primary)' }}>
              <h3 className="mb-2">{t('definePath')} for {selectedOrder.id}</h3>
              <p className="text-muted mb-4">Customer requested <strong>{selectedOrder.shippingMethod}</strong> delivery. Select port sequence below.</p>
              
              <div className="mb-4">
                <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Selected Path:</div>
                <div className="flex flex-wrap gap-2 p-3 glass-panel" style={{ minHeight: '50px', background: 'rgba(0,0,0,0.2)' }}>
                  {customRoute.length === 0 && <span className="text-muted">No ports selected yet...</span>}
                  {customRoute.map((p, i) => (
                    <div key={p} className="flex items-center gap-1 btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem' }}>
                      {i + 1}. {p}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Available Ports:</div>
                <div className="grid grid-cols-4 gap-2">
                  {availablePorts.map(port => (
                    <button 
                      key={port} 
                      className={`btn ${customRoute.includes(port) ? 'btn-accent' : 'btn-outline'}`}
                      style={{ padding: '0.5rem', fontSize: '0.75rem', textAlign: 'left', justifyContent: 'flex-start' }}
                      onClick={() => togglePort(port)}
                    >
                      {customRoute.includes(port) && <Check size={14} />} {port}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="btn btn-primary" onClick={handleUpdateRoute} disabled={customRoute.length === 0}><Map size={18}/> {t('dispatch')}</button>
                <button className="btn btn-outline" onClick={() => { setSelectedOrder(null); setCustomRoute([]); }}><X size={18}/> {t('back')}</button>
              </div>
            </div>
          )}

          <div className="glass-panel" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)' }}>
                  <th style={{ padding: '1rem' }}>Order ID</th>
                  <th style={{ padding: '1rem' }}>{t('products')}</th>
                  <th style={{ padding: '1rem' }}>Method</th>
                  <th style={{ padding: '1rem' }}>{t('status')}</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{o.id}</td>
                    <td style={{ padding: '1rem' }}>{o.product.name} (x{o.quantity})</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem',
                        background: o.shippingMethod === 'fast' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                        color: o.shippingMethod === 'fast' ? 'var(--accent)' : 'var(--primary)'
                      }}>
                        {o.shippingMethod.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ color: o.status === 'Processing' ? 'var(--danger)' : 'var(--accent)' }}>{o.status}</span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      {o.status === 'Processing' ? (
                        <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={() => { setSelectedOrder(o); setCustomRoute(o.customRoute || []); }}>
                          <Map size={16} /> {t('definePath')}
                        </button>
                      ) : (
                        <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }} onClick={() => { setSelectedOrder(o); setCustomRoute(o.customRoute || []); }}>
                          <Edit2 size={16} /> Update Route
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ padding: '3rem', textAlign: 'center' }} className="text-muted">No orders received yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

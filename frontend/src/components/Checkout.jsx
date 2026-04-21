import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plane, Ship, CheckCircle, ArrowRight, Bot, Zap, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [shippingMethod, setShippingMethod] = useState('slow');
  const [loading, setLoading] = useState(false);
  const [splitShipping, setSplitShipping] = useState(false);
  const [splitQty, setSplitQty] = useState(1);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetch(`https://smart-supply-chain-mgg1.onrender.com/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="text-center mt-8"><h2>Loading checkout...</h2></div>;

  const baseCost = product.price * quantity;
  const shippingCost = shippingMethod === 'fast' ? (baseCost * 0.15 + 5000) : (baseCost * 0.05 + 1000);
  const totalCost = baseCost + shippingCost;
  const co2Emissions = shippingMethod === 'fast' ? quantity * 50 : quantity * 10;

  const handleOrder = () => {
    navigate('/payment', { 
      state: { 
        productId: product.id, 
        quantity, 
        shippingMethod,
        totalCost,
        baseCost,
        shippingCost
      } 
    });
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <button 
        className="btn btn-outline mb-4" 
        onClick={() => navigate(-1)} 
        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
      >
        <ArrowLeft size={16} /> {t('back')}
      </button>
      <h1 className="mb-4">{t('configureOrder')}</h1>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="mb-2">{t('productSummary')}</h3>
          <div className="flex gap-4 items-center mb-4 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <img src={product.image} alt={product.name} style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
            <div>
              <div style={{ fontWeight: '600' }}>{product.name}</div>
              <div className="text-muted">${product.price.toLocaleString()} / unit</div>
            </div>
          </div>
          
          <div className="input-group">
            <label>{t('quantity')}</label>
            <input 
              type="number" 
              min="1" 
              max={product.stock}
              value={quantity} 
              onChange={e => setQuantity(parseInt(e.target.value) || 1)} 
              className="input-control"
            />
          </div>
          
          <div className="mt-4" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '0.5rem' }}>
              <input type="checkbox" checked={splitShipping} onChange={e => setSplitShipping(e.target.checked)} />
              {t('splitShipment')}
            </label>
            
            {splitShipping && (
              <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                <div className="flex justify-between items-center mb-2">
                  <span>Facility 1 (New York):</span>
                  <span>{quantity - splitQty} units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Facility 2 (London):</span>
                  <input type="number" min="1" max={quantity > 1 ? quantity - 1 : 1} value={splitQty} onChange={e => setSplitQty(parseInt(e.target.value) || 1)} className="input-control" style={{ width: '80px', padding: '0.25rem' }} />
                </div>
                <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Requires custom clearance at multiple borders.</p>
              </div>
            )}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="mb-2">{t('logisticsRouting')}</h3>
          <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>Select your preferred delivery timeline and transport mode.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Fast Option */}
            <div 
              className="glass-panel" 
              style={{ 
                padding: '1rem', 
                cursor: 'pointer',
                border: shippingMethod === 'fast' ? '2px solid var(--accent)' : '1px solid var(--border)',
                backgroundColor: shippingMethod === 'fast' ? 'rgba(16, 185, 129, 0.1)' : 'transparent'
              }}
              onClick={() => setShippingMethod('fast')}
            >
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2" style={{ fontWeight: '600', color: shippingMethod === 'fast' ? 'var(--accent)' : 'white' }}>
                  <Plane size={20} /> {t('priorityAir')}
                </div>
                {shippingMethod === 'fast' && <CheckCircle size={20} color="var(--accent)" />}
              </div>
              <div className="text-muted" style={{ fontSize: '0.85rem' }}>Delivered in 2-4 days. High priority handling.</div>
            </div>

            {/* Slow Option */}
            <div 
              className="glass-panel" 
              style={{ 
                padding: '1rem', 
                cursor: 'pointer',
                border: shippingMethod === 'slow' ? '2px solid var(--primary)' : '1px solid var(--border)',
                backgroundColor: shippingMethod === 'slow' ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
              }}
              onClick={() => setShippingMethod('slow')}
            >
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2" style={{ fontWeight: '600', color: shippingMethod === 'slow' ? 'var(--primary)' : 'white' }}>
                  <Ship size={20} /> {t('cargoShip')}
                </div>
                {shippingMethod === 'slow' && <CheckCircle size={20} color="var(--primary)" />}
              </div>
              <div className="text-muted" style={{ fontSize: '0.85rem' }}>Delivered in 14-21 days. Cost effective routing.</div>
            </div>
          </div>

          <div className="mt-4 p-3 rounded" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--accent)' }}>
            <div className="flex items-center gap-2 mb-1" style={{ color: 'var(--accent)', fontWeight: '600' }}>
              <Bot size={16} /> {t('aiOptimizer')}
            </div>
            <p style={{ fontSize: '0.85rem' }}>
              Based on global weather patterns and current port congestion in Rotterdam, our AI recommends <strong>{shippingMethod === 'fast' ? 'Priority Air & Train' : 'Standard Cargo Ship'}</strong>. {shippingMethod === 'fast' ? 'Air freight avoids the current 4-day backlog at major seaports.' : 'Ship routes are currently experiencing mild delays, but offer the best cost efficiency.'}
            </p>
          </div>
        </div>
      </div>

      <div className="glass-panel mt-4" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="text-muted mb-1">{t('totalCost')}</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-main)' }}>
            ${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-muted" style={{ fontSize: '0.85rem' }}>
            Base: ${baseCost.toLocaleString()} + Logistics: ${shippingCost.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.85rem', color: shippingMethod === 'fast' ? 'var(--danger)' : 'var(--accent)', marginTop: '0.25rem' }}>
            {t('carbonFootprint')}: {co2Emissions} kg CO₂
          </div>
        </div>
        
        <button 
          className="btn btn-primary" 
          style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
          onClick={handleOrder}
        >
          {t('proceedPayment')} <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

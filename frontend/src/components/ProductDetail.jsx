import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Package, Truck, Zap, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://smart-supply-chain-mgg1.onrender.com/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="text-center mt-8">Loading product details...</div>;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <button className="btn btn-outline mb-4" onClick={() => navigate('/')} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
        <ArrowLeft size={16} /> Back to Catalog
      </button>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel" style={{ height: '500px', overflow: 'hidden' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        
        <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}>
          {product.id === 2 && (
            <div style={{ display: 'inline-flex', background: 'var(--accent)', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', alignItems: 'center', gap: '0.25rem', marginBottom: '1rem', width: 'fit-content' }}>
              <Zap size={14} /> AI Recommended for your Industry
            </div>
          )}
          
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{product.name}</h1>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
            ${product.price.toLocaleString()}
          </div>
          
          <p className="text-muted mb-4" style={{ lineHeight: '1.6', flexGrow: 1 }}>
            {product.description}
            <br/><br/>
            Engineered for high performance and durability, this machinery is standard-compliant and ready for global deployment.
          </p>

          <div className="mb-4" style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <h4 className="mb-2">Logistics Availability</h4>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.9rem' }}><CheckCircle size={16} color="var(--accent)" /> {product.stock} units in stock</div>
              <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.9rem' }}><Package size={16} color="var(--primary)" /> Ready to ship</div>
              <div className="flex items-center gap-2 text-muted" style={{ fontSize: '0.9rem' }}><Truck size={16} /> Global delivery</div>
            </div>
          </div>

          <button className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }} onClick={() => {
            if (user) {
              navigate(`/checkout/${product.id}`);
            } else {
              navigate('/auth');
            }
          }}>
            <ShoppingCart size={20} /> Configure Order & Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

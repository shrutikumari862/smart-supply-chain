import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, BrainCircuit } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    fetch('https://smart-supply-chain-mgg1.onrender.com/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h1 className="mb-2">{t('catalogTitle')}</h1>
        <p className="text-muted">{t('catalogSub')}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} className="card-img" />
            <div className="card-body">
              <div className="flex justify-between items-start mb-2">
                <h3 className="card-title">{product.name}</h3>
                <div className="price-tag">${product.price.toLocaleString()}</div>
              </div>
              <p className="card-text mb-4">{product.description}</p>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1 text-accent" style={{ fontSize: '0.85rem', fontWeight: '600' }}>
                  <BrainCircuit size={16} /> {t('aiRecommended')}
                </div>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <ShoppingCart size={18} /> {t('viewDetails')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

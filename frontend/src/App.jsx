import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Package, Truck, Activity, Bell, User, LogOut, Settings, Globe } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import { useNotifications } from './context/NotificationContext';
import { useLanguage } from './context/LanguageContext';

import ProductCatalog from './components/ProductCatalog';
import Checkout from './components/Checkout';
import LiveTracking from './components/LiveTracking';
import Payment from './components/Payment';
import AIAssistant from './components/AIAssistant';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import SupplierDashboard from './components/SupplierDashboard';
import ProductDetail from './components/ProductDetail';

function Navbar() {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <Activity size={28} color="var(--accent)" />
        <span>Smart<span className="text-gradient">Supply</span></span>
      </Link>
      
      <div className="flex gap-4 items-center">
        <div className="flex items-center gap-2 glass-panel" style={{ padding: '0.25rem 0.75rem', borderRadius: '20px', border: '1px solid var(--border)' }}>
          <Globe size={16} color="var(--accent)" />
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value)}
            style={{ 
              background: 'transparent', 
              color: 'white', 
              border: 'none', 
              fontSize: '0.85rem', 
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            <option value="en" style={{color: 'black'}}>English</option>
            <option value="hi" style={{color: 'black'}}>हिंदी (Hindi)</option>
            <option value="zh" style={{color: 'black'}}>中文 (Chinese)</option>
            <option value="es" style={{color: 'black'}}>Español (Spanish)</option>
          </select>
        </div>

        <Link to="/" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
          <Package size={18} /> {t('catalog')}
        </Link>
        
        {user ? (
          <>
            <Link to={user.role === 'supplier' ? '/supplier' : '/dashboard'} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              <Settings size={18} /> {t('dashboard')}
            </Link>
            
            <div style={{ position: 'relative', cursor: 'pointer', padding: '0.5rem' }}>
              <Bell size={20} />
              {unreadCount > 0 && (
                <span style={{ 
                  position: 'absolute', top: '0', right: '0', 
                  background: 'var(--danger)', color: 'white', 
                  borderRadius: '50%', width: '16px', height: '16px', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontSize: '0.6rem', fontWeight: 'bold' 
                }}>
                  {unreadCount}
                </span>
              )}
            </div>

            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => { logout(); navigate('/auth'); }}>
              <LogOut size={18} /> {t('logout')}
            </button>
          </>
        ) : (
          <Link to="/auth" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            <User size={18} /> {t('login')}
          </Link>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      
      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<ProductCatalog />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/supplier" element={<SupplierDashboard />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/tracking/:id" element={<LiveTracking />} />
        </Routes>
      </main>

      <AIAssistant />
    </Router>
  );
}

export default App;

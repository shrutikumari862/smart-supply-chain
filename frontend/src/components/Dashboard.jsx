import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, Package, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    if (user.role === 'supplier') {
      navigate('/supplier');
      return;
    }

    fetch('https://smart-supply-chain-mgg1.onrender.com/api/analytics')
      .then(res => res.json())
      .then(data => setAnalytics(data));
  }, [user, navigate]);

  if (!analytics) return <div className="text-center mt-8">Loading dashboard...</div>;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="mb-1">{t('customerDashboard')}</h1>
          <p className="text-muted">Welcome back, {user?.name}</p>
        </div>
        <button className="btn btn-outline" onClick={() => { logout(); navigate('/'); }}>{t('logout')}</button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-2 mb-2 text-muted"><Package size={18} /> {t('totalOrders')}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{analytics.totalOrders}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-2 mb-2 text-muted"><TrendingUp size={18} /> {t('activeShipments')}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>{analytics.activeShipments}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-2 mb-2 text-muted"><Leaf size={18} /> {t('sustainabilityScore')}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent)' }}>A- (Excellent)</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel" style={{ padding: '1.5rem', height: '400px' }}>
          <h3 className="mb-4">{t('spendingTrends')}</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={analytics.trends}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border)' }} />
              <Legend />
              <Line type="monotone" dataKey="spend" stroke="#3b82f6" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', height: '400px' }}>
          <h3 className="mb-4">{t('co2EmissionsTitle')}</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={analytics.trends}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--bg-dark)', border: '1px solid var(--border)' }} />
              <Legend />
              <Bar dataKey="co2" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

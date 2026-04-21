import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Building, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  
  // Get data passed from Checkout
  const orderData = location.state;

  if (!orderData) {
    return (
      <div className="text-center mt-8">
        <h2>Invalid Order Session</h2>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/')}>Return to Catalog</button>
      </div>
    );
  }

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Create order in backend after payment
      const res = await fetch('https://smart-supply-chain-mgg1.onrender.com/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...orderData,
          paymentMethod
        })
      });
      const data = await res.json();
      
      // Simulate payment processing delay
      setTimeout(() => {
        navigate(`/tracking/${data.order.trackingId}`);
      }, 1500);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <button 
        className="btn btn-outline mb-4" 
        onClick={() => navigate(-1)} 
        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
      >
        <ArrowLeft size={16} /> Back
      </button>
      <h1 className="mb-4">Secure <span className="text-gradient">Checkout</span></h1>
      
      <div className="grid grid-cols-2 gap-4">
        {/* Payment Methods */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="mb-4 flex items-center gap-2"><ShieldCheck size={20} color="var(--accent)" /> Select Payment</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div 
              className="glass-panel" 
              style={{ 
                padding: '1rem', cursor: 'pointer',
                border: paymentMethod === 'card' ? '2px solid var(--primary)' : '1px solid var(--border)',
                background: paymentMethod === 'card' ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
              }}
              onClick={() => setPaymentMethod('card')}
            >
              <div className="flex items-center gap-2" style={{ fontWeight: '600' }}><CreditCard /> Corporate Credit Card</div>
            </div>
            
            <div 
              className="glass-panel" 
              style={{ 
                padding: '1rem', cursor: 'pointer',
                border: paymentMethod === 'paypal' ? '2px solid var(--primary)' : '1px solid var(--border)',
                background: paymentMethod === 'paypal' ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
              }}
              onClick={() => setPaymentMethod('paypal')}
            >
              <div className="flex items-center gap-2" style={{ fontWeight: '600' }}><Wallet /> PayPal Business</div>
            </div>

            <div 
              className="glass-panel" 
              style={{ 
                padding: '1rem', cursor: 'pointer',
                border: paymentMethod === 'bank' ? '2px solid var(--primary)' : '1px solid var(--border)',
                background: paymentMethod === 'bank' ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
              }}
              onClick={() => setPaymentMethod('bank')}
            >
              <div className="flex items-center gap-2" style={{ fontWeight: '600' }}><Building /> Wire Transfer</div>
            </div>
          </div>
        </div>

        {/* Order Summary & Form */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 className="mb-4">Order Summary</h3>
          
          <div className="mb-4 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <div className="flex justify-between mb-2">
              <span className="text-muted">Total Amount</span>
              <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>
                ${orderData.totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Shipping</span>
              <span>{orderData.shippingMethod === 'fast' ? 'Priority Air/Train' : 'Standard Ship/Truck'}</span>
            </div>
          </div>

          {paymentMethod === 'card' && (
            <div className="animate-fade-in">
              <div className="input-group">
                <label>Card Number</label>
                <input type="text" className="input-control" placeholder="0000 0000 0000 0000" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="input-group">
                  <label>Expiry Date</label>
                  <input type="text" className="input-control" placeholder="MM/YY" />
                </div>
                <div className="input-group">
                  <label>CVC</label>
                  <input type="text" className="input-control" placeholder="123" />
                </div>
              </div>
            </div>
          )}

          {paymentMethod !== 'card' && (
            <div className="animate-fade-in text-muted mb-4">
              You will be redirected to the secure portal to complete your {paymentMethod === 'paypal' ? 'PayPal' : 'Wire Transfer'} transaction.
            </div>
          )}

          <button 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '1rem' }}
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? 'Processing Payment...' : `Pay $${orderData.totalCost.toLocaleString()}`}
          </button>
        </div>
      </div>
    </div>
  );
}

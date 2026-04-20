import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, LogIn, UserPlus, Building } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('customer');
  const [error, setError] = useState('');
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLogin) {
      const success = await login(username, password);
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Invalid username or password.');
      }
    } else {
      const result = await signup(username, password, role, name);
      if (result.success) {
        navigate(role === 'supplier' ? '/supplier' : '/dashboard');
      } else {
        setError(result.message);
      }
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '450px', margin: '4rem auto' }}>
      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <h2 className="mb-4 text-center">System <span className="text-gradient">{isLogin ? 'Login' : 'Registration'}</span></h2>
        
        <form onSubmit={handleSubmit}>
          {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}
          
          {!isLogin && (
            <>
              <div className="input-group">
                <label>Account Type</label>
                <select className="input-control" value={role} onChange={e => setRole(e.target.value)} style={{ color: 'black' }}>
                  <option value="customer">Corporate Customer</option>
                  <option value="supplier">Logistics Supplier</option>
                </select>
              </div>
              <div className="input-group">
                <label>Company / Display Name</label>
                <div style={{ position: 'relative' }}>
                  <Building size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    required
                    className="input-control" 
                    style={{ width: '100%', paddingLeft: '2.5rem' }} 
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          <div className="input-group">
            <label>Username</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                required
                className="input-control" 
                style={{ width: '100%', paddingLeft: '2.5rem' }} 
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
          </div>
          
          <div className="input-group mb-4">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="password" 
                required
                className="input-control" 
                style={{ width: '100%', paddingLeft: '2.5rem' }} 
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {isLogin ? <><LogIn size={18} /> Authenticate</> : <><UserPlus size={18} /> Register Account</>}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button 
            type="button"
            className="btn btn-outline" 
            style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', border: 'none' }}
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

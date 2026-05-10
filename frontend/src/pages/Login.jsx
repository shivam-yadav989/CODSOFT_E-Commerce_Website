import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      alert("Login Successful! Welcome to CODSOFT Store.");
      navigate('/'); 
    } else {
      alert("Please enter valid credentials.");
    }
  };

  return (
    <div style={{ 
      display: 'flex', justifyContent: 'center', alignItems: 'center', 
      minHeight: '100vh', backgroundColor: '#1a1a1a', color: 'white' 
    }}>
      <div style={{ 
        backgroundColor: '#242424', padding: '40px', borderRadius: '12px', 
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)', width: '100%', maxWidth: '400px' 
      }}>
        <h2 style={{ textAlign: 'center', color: '#646cff', marginBottom: '30px' }}>Login</h2>
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ 
                width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #333', 
                backgroundColor: '#1a1a1a', color: 'white', outline: 'none' 
              }} 
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Password</label>
            <input 
              type="password" 
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ 
                width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #333', 
                backgroundColor: '#1a1a1a', color: 'white', outline: 'none' 
              }} 
            />
          </div>

          <button type="submit" style={{ 
            width: '100%', padding: '12px', backgroundColor: '#646cff', color: 'white', 
            border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' 
          }}>
            Sign In
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#aaa' }}>
          {/* FIX: Yahan path "/" se badal kar "/register" kar diya hai */}
          Don't have an account? <Link to="/register" style={{ color: '#646cff', textDecoration: 'none' }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
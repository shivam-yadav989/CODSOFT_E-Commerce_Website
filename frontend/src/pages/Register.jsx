import { useState } from 'react'; // Import sahi hai
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  // FIX: useState ko use kar rahe hain taaki error hat jaye
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const inputStyle = { 
    width: '100%', 
    padding: '12px', 
    marginBottom: '20px', 
    borderRadius: '8px', 
    border: '1px solid #333', 
    backgroundColor: '#121212', 
    color: 'white', 
    outline: 'none' 
  };

  const btnStyle = { 
    width: '100%', 
    padding: '12px', 
    backgroundColor: '#646cff', 
    color: 'white', 
    border: 'none', 
    borderRadius: '8px', 
    fontWeight: 'bold', 
    cursor: 'pointer' 
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', backgroundColor: '#121212' }}>
      <div style={{ backgroundColor: '#1f1f1f', padding: '40px', borderRadius: '15px', width: '350px', border: '1px solid #333' }}>
        <h2 style={{ color: '#646cff', textAlign: 'center', marginBottom: '30px' }}>Register</h2>
        
        <input 
          type="text" 
          placeholder="Full Name" 
          style={inputStyle} 
          onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          style={inputStyle} 
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <input 
          type="password" 
          placeholder="Password" 
          style={inputStyle} 
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
        
        <button onClick={() => navigate('/login')} style={btnStyle}>
          Sign Up
        </button>

        <p style={{ color: '#aaa', textAlign: 'center', marginTop: '15px', fontSize: '14px' }}>
          Already have an account? <Link to="/login" style={{ color: '#646cff', textDecoration: 'none' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
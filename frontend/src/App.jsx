import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import CartPage from './pages/CartPage';
import Login from './pages/Login';
import Register from './pages/Register'; // ENSURE: Ye file exist karni chahiye

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All'); 
  const { addToCart } = useCart();

  const categories = ["All", "Electronics", "Fashion", "Sports"];

  useEffect(() => {
    // API calling from backend
    axios.get('https://codsoft-e-commerce-website.onrender.com/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log("Error fetching products:", err));
  }, []);

  // Filtering Logic: Dono Name aur Category filter honge
  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', padding: '40px' }}>
      
      {/* Search Bar */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <input 
          placeholder="Search premium products..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchStyle}
        />
      </div>

      {/* Category Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '50px' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '10px 25px',
              borderRadius: '25px',
              border: '1px solid #646cff',
              backgroundColor: selectedCategory === cat ? '#646cff' : 'transparent',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: '0.3s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div style={gridStyle}>
        {filtered.length > 0 ? (
          filtered.map(p => (
            <div key={p._id} style={cardStyle}>
              <img src={p.image} style={imgStyle} alt={p.name} />
              <h3 style={{ color: 'white', margin: '15px 0 5px' }}>{p.name}</h3>
              <p style={{ color: '#aaa', fontSize: '14px' }}>{p.category}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                <span style={{ color: '#646cff', fontWeight: 'bold', fontSize: '20px' }}>₹{p.price}</span>
                <button onClick={() => addToCart(p)} style={addBtnStyle}>Add to Cart</button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: 'white', textAlign: 'center', gridColumn: '1/-1' }}>No products found!</p>
        )}
      </div>
    </div>
  );
}

// Styles
const searchStyle = { width: '100%', maxWidth: '500px', padding: '15px 25px', borderRadius: '30px', border: '1px solid #333', backgroundColor: '#1f1f1f', color: 'white', outline: 'none' };
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' };
const cardStyle = { backgroundColor: '#1f1f1f', borderRadius: '15px', padding: '15px', border: '1px solid #333' };
const imgStyle = { width: '100%', height: '220px', objectFit: 'cover', borderRadius: '10px' };
const addBtnStyle = { padding: '10px 20px', backgroundColor: '#646cff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };

export default App;
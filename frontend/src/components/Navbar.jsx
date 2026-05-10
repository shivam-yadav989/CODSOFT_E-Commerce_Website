import { ShoppingCart, Store, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartItems } = useCart();
  // Saare items ki quantity jod kar total count nikalta hai
  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav style={{ 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      padding: '15px 60px', backgroundColor: '#1f1f1f', borderBottom: '1px solid #646cff',
      position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 4px 15px rgba(0,0,0,0.4)'
    }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '22px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Store color="#646cff" size={28} /> CODSOFT STORE
      </Link>

      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <Link to="/login" style={{ 
          color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', 
          backgroundColor: '#333', padding: '8px 15px', borderRadius: '8px' 
        }}>
          <User size={18} color="#646cff" /> Login
        </Link>
        
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', position: 'relative' }}>
          <ShoppingCart size={24} color="#646cff" />
          {itemCount > 0 && (
            <span style={{ 
              position: 'absolute', top: '-10px', right: '-12px', backgroundColor: '#646cff', 
              color: 'white', borderRadius: '50%', padding: '2px 7px', fontSize: '12px', fontWeight: 'bold' 
            }}>
              {itemCount}
            </span>
          )}
          Cart
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
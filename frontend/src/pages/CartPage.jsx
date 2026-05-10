import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePayment = () => {
    if (cartItems.length === 0) return alert("Bhai, cart khali hai!");

    // Ab ₹undefined nahi aayega
    alert(`Redirecting to Secure Payment for ₹${totalPrice}...`);
    
    setTimeout(() => {
      alert("Payment Successful! Order placed successfully.");
      clearCart(); // Payment ke baad cart khali kar do
      navigate('/');
    }, 2000);
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#121212', minHeight: '100vh', color: 'white' }}>
      <h2 style={{ marginBottom: '20px' }}>Your Shopping Cart</h2>
      
      {cartItems.length === 0 ? (
        <p>Cart khali hai, shopping chalu karo!</p>
      ) : (
        <div style={{ maxWidth: '800px' }}>
          {cartItems.map((item, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #333' }}>
              <span>{item.name}</span>
              <div>
                <span style={{ marginRight: '20px' }}>₹{item.price}</span>
                <button onClick={() => removeFromCart(item._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Remove</button>
              </div>
            </div>
          ))}
          
          <div style={{ marginTop: '40px', textAlign: 'right' }}>
            {/* Total display fix */}
            <h3 style={{ fontSize: '24px' }}>Total Amount: <span style={{ color: '#646cff' }}>₹{totalPrice}</span></h3>
            <button 
              onClick={handlePayment}
              style={{ marginTop: '20px', padding: '12px 30px', backgroundColor: '#646cff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Proceed to Pay
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
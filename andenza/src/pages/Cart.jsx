import { useState } from "react";
import { Link } from "react-router-dom";
import { FaTrashAlt, FaCheckCircle } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Cart.css";

function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutSuccess(true);
  };

  const handleCloseSuccess = () => {
    clearCart();
    setCheckoutSuccess(false);
  };

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="cart-page">
        <header className="cart-header">
          <h1>Shopping Bag</h1>
          <p>Review your selected pieces and checkout.</p>
        </header>

        {checkoutSuccess ? (
          <div className="checkout-success-overlay">
            <div className="checkout-success-modal">
              <FaCheckCircle className="success-icon" />
              <h2>Order Placed Successfully!</h2>
              <p>
                Thank you for shopping with <strong>ANDENZA</strong>. We have received your order and will email you tracking details shortly.
              </p>
              <Link to="/women" className="continue-btn" onClick={handleCloseSuccess}>
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your Shopping Bag is Empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <div className="empty-cart-ctas">
              <Link to="/women" className="shop-link-btn">
                Shop Women's Collection
              </Link>
              <Link to="/men" className="shop-link-btn secondary">
                Shop Men's Collection
              </Link>
            </div>
          </div>
        ) : (
          <div className="cart-content">
            {/* Left Column: Items List */}
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-item-card">
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  
                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <span className="cart-item-category">{item.category}</span>
                      <h3 className="cart-item-name">{item.name}</h3>
                    </div>
                    
                    <div className="cart-item-price-qty">
                      <p className="cart-item-price">₹{item.price.toLocaleString("en-IN")}</p>
                      
                      <div className="qty-selector">
                        <button 
                          className="qty-btn" 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button 
                          className="qty-btn" 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-item-footer">
                      <p className="cart-item-subtotal">
                        Total: <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
                      </p>
                      
                      <button 
                        className="remove-item-btn" 
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                      >
                        <FaTrashAlt /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary */}
            <div className="cart-summary-sidebar">
              <div className="summary-card">
                <h3>Order Summary</h3>
                <hr className="summary-divider" />
                
                <div className="summary-row">
                  <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                
                <div className="summary-row">
                  <span>Standard Delivery</span>
                  <span className="free-text">FREE</span>
                </div>
                
                <hr className="summary-divider" />
                
                <div className="summary-row total-row">
                  <span>Estimated Total</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                
                <button className="checkout-btn" onClick={handleCheckout}>
                  Proceed to Checkout
                </button>
                
                <p className="checkout-security-notice">
                  🔒 Secure checkout. Satisfaction guaranteed.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Cart;

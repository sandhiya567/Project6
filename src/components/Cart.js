import React from 'react';
import CartItem from './CartItem';
import { Link } from 'react-router-dom';

function Cart({ cart, removeFromCart, updateQuantity, subtotal, discount, total }) {
  return (
    <div>
      <h1 className="page-title">Your Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="empty-cart">
          <div>Your cart is empty</div>
          <Link to="/" className="continue-shopping">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <CartItem 
                key={item.id} 
                item={item} 
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
              />
            ))}
          </div>
          
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Discount (10%):</span>
              <span className="discount">-${discount.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
            <Link to="/" className="continue-shopping">Continue Shopping</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
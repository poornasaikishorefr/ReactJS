import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity, clearCart } from '../slices/cartSlice'
import { useNavigate } from 'react-router-dom'
import '../styles/CartPage.css'

const CartPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items, total } = useSelector(state => state.cart)

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty 🛒</h2>
        <button onClick={() => navigate('/products')}>Continue Shopping</button>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <span className="item-image">{item.image}</span>
            <div className="item-details">
              <h3>{item.name}</h3>
              <p>${item.price}</p>
            </div>
            <div className="item-quantity">
              <button onClick={() => dispatch(updateQuantity({id: item.id, quantity: item.quantity - 1}))}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(updateQuantity({id: item.id, quantity: item.quantity + 1}))}>+</button>
            </div>
            <p className="item-total">${item.price * item.quantity}</p>
            <button onClick={() => dispatch(removeFromCart(item.id))} className="remove-btn">Remove</button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h2>Total: ${total}</h2>
        <button onClick={() => navigate('/checkout')} className="checkout-btn">Proceed to Checkout</button>
        <button onClick={() => dispatch(clearCart())} className="clear-cart-btn">Clear Cart</button>
      </div>
    </div>
  )
}

export default CartPage

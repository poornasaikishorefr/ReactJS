import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import '../styles/Navbar.css'

const Navbar = () => {
  const navigate = useNavigate()
  const cartItems = useSelector(state => state.cart.items)
  const isAuthenticated = localStorage.getItem('user') ? true : false

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🛒 ShopHub
        </Link>
        <div className="nav-menu">
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/cart" className="nav-link">
            Cart ({cartItems.length})
          </Link>
          {isAuthenticated ? (
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          ) : (
            <Link to="/login" className="nav-link">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

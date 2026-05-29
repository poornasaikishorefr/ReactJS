import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const PublicRoute = () => {
  const isAuthenticated = localStorage.getItem('user') ? true : false

  return isAuthenticated ? <Navigate to="/products" /> : <Outlet />
}

export default PublicRoute

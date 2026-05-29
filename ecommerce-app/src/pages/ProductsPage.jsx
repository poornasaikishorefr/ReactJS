import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, setFilter } from '../slices/productSlice'
import ProductCard from '../components/ProductCard'
import SkeletonCard from '../components/SkeletonCard'
import '../styles/ProductsPage.css'

const ProductsPage = () => {
  const dispatch = useDispatch()
  const { items, status, filter } = useSelector(state => state.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const categories = ['all', ...new Set(items.map(p => p.category))]
  const filteredProducts = filter === 'all' 
    ? items 
    : items.filter(p => p.category === filter)

  return (
    <div className="products-container">
      <h1>Products</h1>
      
      <div className="filter-section">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => dispatch(setFilter(cat))}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {status === 'loading' ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
  )
}

export default ProductsPage

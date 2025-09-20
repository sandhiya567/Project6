import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products, addToCart, cart }) {
  return (
    <div>
      <h1 className="page-title">Our Products</h1>
      {products.length === 0 ? (
        <div className="loading-state">
          <div>Loading products...</div>
        </div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart}
              inCart={cart.some(item => item.id === product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
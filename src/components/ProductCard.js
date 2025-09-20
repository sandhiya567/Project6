import React from 'react';

function ProductCard({ product, addToCart, inCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <button
          onClick={() => addToCart(product)}
          className="btn-add"
        >
          {'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
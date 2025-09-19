import React from 'react';



function ProductCard({ product, quantityInCart, onCartUpdate, onProductClick }) {

  return (

    <div className="product-card">

      <div className="product-image-container" onClick={() => onProductClick(product)}>

        <img src={product.image} alt={product.name} className="product-image" />

      </div>

      <h3 className="product-name">{product.name}</h3>

      <div className="product-controls">

        <button onClick={() => onCartUpdate(product.id, -1)}>-</button>

        <span className="product-quantity">{quantityInCart}</span>

        <button onClick={() => onCartUpdate(product.id, 1)}>+</button>

      </div>

    </div>

  );

}



export default ProductCard;
import React from 'react';

import ProductCard from './ProductCard';



function ProductList({ products, cartItems, onCartUpdate, onProductClick }) {

  return (

    <div className="product-list">

      {products.map(product => {

        const cartItem = cartItems.find(item => item.id === product.id);

        const quantityInCart = cartItem ? cartItem.quantity : 0;

        return (

          <ProductCard

            key={product.id}

            product={product}

            quantityInCart={quantityInCart}

            onCartUpdate={onCartUpdate}

            onProductClick={onProductClick}

          />

        );

      })}

    </div>

  );

}



export default ProductList;
import React from 'react';

import { Link } from 'react-router-dom';



function Cart({ products, cartItems, onCartUpdate }) {

  const cartProductDetails = cartItems.map(item => {

    const product = products.find(p => p.id === item.id);

    return { ...product, quantity: item.quantity };

  });



  const totalPrice = cartProductDetails.reduce((total, item) => {

    return total + (item.price * item.quantity);

  }, 0);



  return (

    <div className="cart-container">

      <h2>Your Cart Items</h2>

      {cartItems.length === 0 ? (

        <p>Your cart is empty.</p>

      ) : (

        <div className="cart-items">

          {cartProductDetails.map(item => (

            <div key={item.id} className="cart-item">

              <img src={item.image} alt={item.name} className="cart-item-image" />

              <div className="cart-item-details">

                <p>{item.name}</p>

                <div className="product-controls">

                  <button onClick={() => onCartUpdate(item.id, -1)}>-</button>

                  <span className="product-quantity">{item.quantity}</span>

                  <button onClick={() => onCartUpdate(item.id, 1)}>+</button>

                </div>

              </div>

            </div>

          ))}

           <div className="cart-total">

             <h3>Total: ${totalPrice.toFixed(2)}</h3>

           </div>

          <Link to="/signin" className="checkout-button">

            Check Out

          </Link>

        </div>

      )}

    </div>

  );

}



export default Cart;
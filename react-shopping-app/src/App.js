// src/App.js



import React, { useState } from 'react';

import { Routes, Route, useNavigate } from 'react-router-dom';

import Header from './components/Header';

import ProductList from './components/ProductList';

import Cart from './components/Cart';

import SignIn from './components/SignIn';

import Checkout from './components/Checkout';

import ProductPopup from './components/ProductPopup';



// Product data - in a real app, this would come from an API

const initialProducts = [

  { id: 'p1', name: 'Unisex Cologne', image: '/images/cologne.jpg', price: 60, rating: 4.2 },

  { id: 'p2', name: 'Apple iWatch', image: '/images/iwatch.jpg', price: 399, rating: 3.5 },

  { id: 'p3', name: 'Unique Mug', image: '/images/mug.jpg', price: 15, rating: 4.8 },

  { id: 'p4', name: 'Mens Wallet', image: '/images/wallet.jpg', price: 30, rating: 4.0 },

];



function App() {

  const [products] = useState(initialProducts);

  const [cartItems, setCartItems] = useState([]);

  const [user, setUser] = useState(null);

  const [showProductPopup, setShowProductPopup] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const navigate = useNavigate();



  // Handles adding, removing, and updating item quantities in the cart

  const handleCartUpdate = (productId, change) => {

    setCartItems(prevItems => {

      const existingItem = prevItems.find(item => item.id === productId);

      if (existingItem) {

        const newQuantity = existingItem.quantity + change;

        if (newQuantity <= 0) {

          // Remove item if quantity is 0 or less

          return prevItems.filter(item => item.id !== productId);

        } else {

          // Update quantity

          return prevItems.map(item =>

            item.id === productId ? { ...item, quantity: newQuantity } : item

          );

        }

      } else if (change > 0) {

        // Add new item to cart

        return [...prevItems, { id: productId, quantity: 1 }];

      }

      return prevItems; // No change

    });

  };



  const handleProductClick = (product) => {

    setSelectedProduct(product);

    setShowProductPopup(true);

  };



  const handleClosePopup = () => {

    setShowProductPopup(false);

    setSelectedProduct(null);

  };



  const handleFacebookLogin = (userData) => {

    if (userData && userData.name) {

      setUser(userData);

      navigate('/checkout'); // Redirect to checkout after successful login

    }

  };



  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);



  return (

    <div className="App">

      <Header cartItemCount={totalCartItems} />

      {showProductPopup && (

        <ProductPopup product={selectedProduct} onClose={handleClosePopup} />

      )}

      <main className="main-content">

        <Routes>

          <Route

            path="/"

            element={

              <ProductList

                products={products}

                cartItems={cartItems}

                onCartUpdate={handleCartUpdate}

                onProductClick={handleProductClick}

              />

            }

          />

          <Route

            path="/cart"

            element={

              <Cart

                products={products}

                cartItems={cartItems}

                onCartUpdate={handleCartUpdate}

              />

            }

          />

          <Route path="/signin" element={<SignIn onLogin={handleFacebookLogin} />} />

          <Route path="/checkout" element={<Checkout user={user} />} />

        </Routes>

      </main>

    </div>

  );

}



export default App;

// src/components/Header.js



import React from 'react';

import { Link } from 'react-router-dom';



function Header({ cartItemCount }) {

  return (

    <header className="app-header">

      <Link to="/" className="header-title-link">

        <h1 className="header-title">Shop 2 React</h1>

      </Link>

      <Link to="/cart" className="cart-link">

        <div className="cart-icon">🛒</div>

        <span className="cart-count">{cartItemCount}</span>

      </Link>

    </header>

  );

}



export default Header;
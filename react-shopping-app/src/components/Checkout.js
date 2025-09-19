import React from 'react';

import { Link } from 'react-router-dom';



function Checkout({ user }) {

  return (

    <div className="checkout-container">

      <h2>Check Out</h2>

      {user ? (

        <div className="welcome-message">

          <h3>Welcome Back, {user.name}!</h3>

          <p>Thank you for your order.</p>

          {user.picture && <img src={user.picture} alt={user.name} className="profile-pic" />}

        </div>

      ) : (

        <div className="login-prompt">

          <p>You must be signed in to check out.</p>

          <Link to="/signin">Go to Sign In</Link>

        </div>

      )}

    </div>

  );

}



export default Checkout;
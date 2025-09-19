import React from 'react';

import FacebookLogin from 'react-facebook-login';



function SignIn({ onLogin }) {

  const responseFacebook = (response) => {

    console.log(response); // Check the console for the full response object

    if (response.accessToken) {

      onLogin({

        name: response.name,

        email: response.email,

        picture: response.picture.data.url,

      });

    } else {

      console.log('Facebook login failed.');

    }

  };



  return (

    <div className="signin-container">

      <h2>Sign In</h2>

      <p>Please login using the following:</p>

      

      {/* Replace with your actual Facebook App ID */}

      <FacebookLogin

        appId="YOUR_FACEBOOK_APP_ID" 

        autoLoad={false}

        fields="name,email,picture"

        callback={responseFacebook}

        cssClass="facebook-login-button"

        icon="fa-facebook"

      />

      <p><strong>Note:</strong> You must create a Facebook App at developers.facebook.com to get an `appId` and enable OAuth login for your site's URL (e.g., `http://localhost:3000`).</p>

    </div>

  );

}



export default SignIn;
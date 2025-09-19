import React from 'react';



function ProductPopup({ product, onClose }) {

  if (!product) return null;



  return (

    <div className="popup-overlay" onClick={onClose}>

      <div className="popup-content" onClick={(e) => e.stopPropagation()}>

        <button className="popup-close" onClick={onClose}>X</button>

        <img src={product.image} alt={product.name} className="popup-image" />

        <div className="popup-details">

          <h2>{product.name}</h2>

          <p>Ratings: {product.rating}/5</p>

          {/* Add more details here if needed */}

        </div>

      </div>

    </div>

  );

}



export default ProductPopup;
// src/components/HoneypotCard.jsx
import React from 'react';

const HoneypotCard = ({ image }) => {
  const trapStyle = {
    // The most common way to hide elements
    display: 'none', 
    // Alternative: opacity: 0, position: 'absolute', left: '-9999px'
  };

  return (
    <div 
      style={trapStyle} 
      className="card"
      aria-hidden="true" // Ensures screen readers ignore this
    >
      {/* The scraper sees a valid anchor tag with a href.
        If they request this href, we catch them.
      */}
      <a href={image.url} className="photo-link">
         <h3>{image.title}</h3>
         <img src={image.src} alt={image.title} />
      </a>
    </div>
  );
};

export default HoneypotCard;

// src/App.js
import React from 'react';
import { images } from './data/mockImages';
import HoneypotCard from './components/HoneypotCard';

// A simple functional component for real images
const ImageCard = ({ image }) => (
  <div className="card" style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
    <a href={image.url} className="photo-link" style={{ textDecoration: 'none', color: '#333' }}>
      <img src={image.src} alt={image.title} style={{ width: '100%' }} />
      <h3>{image.title}</h3>
    </a>
  </div>
);

export default function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Stock Photo Marketplace</h1>
      <p>Welcome to our gallery. (Inspect Element to find the trap!)</p>
      
      <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        {images.map((img) => {
          if (img.isTrap) {
            // Render the invisible trap
            return <HoneypotCard key={img.id} image={img} />;
          }
          // Render the visible content
          return <ImageCard key={img.id} image={img} />;
        })}
      </div>
    </div>
  );
}

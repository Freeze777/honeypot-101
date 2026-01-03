// src/selector.js

/**
 * This script selects all elements with the class name "card"
 * and extracts the `src` URL from the `img` tag within each card.
 * The extracted URLs are then logged to the console.
 */
function getCardImageSrcs() {
  // Select all elements with the class "card"
  const cards = document.querySelectorAll('.card');

  // Extract the src URL from the img tag within each card
  const imageUrls = Array.from(cards).map(card => {
    const img = card.querySelector('img');
    return img ? img.src : null;
  }).filter(src => src !== null);

  // Log the image URLs to the console
  console.log('Image URLs from .card elements:', imageUrls);

  return imageUrls;
}

// You can run this function in the browser's developer console
// or integrate it into your application to get the URLs.
getCardImageSrcs();

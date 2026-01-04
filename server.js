const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// --- TRAP ENDPOINTS ---

// Trap #1: For bots that crawl href links
app.get('/photo/exclusive-deal-dont-click', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const userAgent = req.headers['user-agent'];

  console.log('---');
  console.log('🪤 LINK TRAP SPRUNG!');
  console.log(`  - IP Address: ${ip}`);
  console.log(`  - User-Agent: ${userAgent}`);
  console.log(`  - Timestamp: ${new Date().toISOString()}`);
  console.log('---');

  // Respond with a convincing dummy page to avoid tipping off the scraper
  const dummyPage = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exclusive Deal - Stock Photo Marketplace</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .container {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    h1 {
      color: #333;
      margin-bottom: 20px;
    }
    .photo-info {
      margin: 20px 0;
      line-height: 1.6;
    }
    .price {
      font-size: 28px;
      color: #e74c3c;
      font-weight: bold;
      margin: 20px 0;
    }
    .btn {
      background-color: #3498db;
      color: white;
      padding: 12px 30px;
      border: none;
      border-radius: 5px;
      font-size: 16px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
    }
    .meta {
      color: #666;
      font-size: 14px;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #eee;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎉 Exclusive Limited Time Offer</h1>
    <div class="photo-info">
      <p><strong>Photo ID:</strong> #XCL-2024-FOX-001</p>
      <p><strong>Title:</strong> Majestic Red Fox in Natural Habitat</p>
      <p><strong>Resolution:</strong> 6000 x 4000 pixels</p>
      <p><strong>License:</strong> Commercial Use Allowed</p>
    </div>
    <div class="price">
      <del style="color: #999; font-size: 20px;">$49.99</del>
      $9.99
    </div>
    <p>This exclusive deal is available for a limited time only. Download high-resolution images for your commercial projects.</p>
    <a href="#" class="btn">Purchase Now</a>
    <div class="meta">
      <p>© 2026 Stock Photo Marketplace. All rights reserved.</p>
      <p>Questions? Contact us at support@stockphotos.example</p>
    </div>
  </div>
</body>
</html>
  `;

  res.status(200).set('Content-Type', 'text/html').send(dummyPage);
});

// Trap #2: For bots that scrape image src attributes
app.get('/images/trap-image.jpg', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const userAgent = req.headers['user-agent'];

  console.log('---');
  console.log('🪤 IMAGE TRAP SPRUNG!');
  console.log(`  - IP Address: ${ip}`);
  console.log(`  - User-Agent: ${userAgent}`);
  console.log(`  - Timestamp: ${new Date().toISOString()}`);
  console.log('---');

  // Respond with the trap image file. This makes the request appear successful.
  const imagePath = path.join(__dirname, 'public', 'images', 'trap-image.jpg');

  if (fs.existsSync(imagePath)) {
    res.set({
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'no-cache',
    });
    res.sendFile(imagePath);
  } else {
    // Fallback to 1x1 transparent pixel if image file doesn't exist
    const pixel = Buffer.from(
      'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      'base64'
    );
    res.set({
      'Content-Type': 'image/gif',
      'Content-Length': pixel.length,
    });
    res.send(pixel);
  }
});


// --- SERVE REACT APP ---

// Serve static files from the React app's build directory
app.use(express.static(path.join(__dirname, 'build')));

// The "catchall" handler: for any request that doesn't match one above,
// send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});


app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}`);
  console.log('This server includes the honeypot trap endpoints.');
  console.log(`React App should be built and available in the 'build' directory.`);
  console.log(`You can run the production app via this server after running 'npm run build'.`);
});

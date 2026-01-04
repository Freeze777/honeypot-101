# 🪤 Honey-Trap: A React Honeypot Demonstration

This project is a simple React application demonstrating a client-side honeypot technique to detect and trap web scrapers. It renders a gallery of images for users while hiding "trap" elements that only bots are likely to interact with.

## How It Works

The application uses a dual-trap strategy combined with modern browser features to accurately detect bots while avoiding false positives from human users.

### The Traps

1.  **URL Following Trap:** An invisible link (`<a href="/photo/exclusive-deal-dont-click">`) is hidden with CSS. Scrapers that crawl by collecting and visiting all `href` attributes will make a request to this URL, identifying themselves.

2.  **Asset Scraping Trap:** The honeypot's image tag points to a special, server-controlled endpoint (`<img src="/images/trap-image.jpg">`). Scrapers that work by downloading all image assets will request this unique URL, providing a second way to detect them.

### Avoiding False Positives

To prevent a normal browser from downloading the hidden trap image, the `<img>` tag includes the `loading="lazy"` attribute. Since the image is inside a `div` with `display: none`, it never enters the browser's viewport. A modern browser will therefore never load the image, preventing a false positive in the server logs. Simple scrapers, however, will ignore this attribute and download the image anyway.

- **Detection:** Any server requests to `/photo/exclusive-deal-dont-click` or `/images/trap-image.jpg` can be logged and identified as bot activity.

## Project Structure



```

├── demo/

│   └── selector.js         # A script demonstrating how a scraper would see the data

├── public/

│   └── robots.txt          # Tells legitimate crawlers to ignore the trap URLs

├── src/

│   ├── ...               # React application source

├── server.js               # Simple Node.js backend with the trap endpoints

...

```



## Getting Started



### Prerequisites



- [Node.js](https://nodejs.org/) (v14 or later)

- [npm](https://www.npmjs.com/)



### Installation



1.  Navigate to the project directory: `cd honeypot-101`

2.  Install the dependencies: `npm install`



### Running the Development Server



To start the React development server (for UI changes):



```bash

npm start

```



The application will be available at [http://localhost:3000](http://localhost:3000). Note: The trap endpoints are not active in this mode.



### Running the Production Server with Trap Endpoints

To test the full system, including the server-side traps, follow these steps:

1.  **Build the React App:** Create a production build of the UI.

    ```bash
    npm run build
    ```

    This will create a `build` folder with the optimized, static assets.

2.  **Start the Node.js Server:**

    ```bash
    npm run server
    ```

    This will start the Express server on port 3001, serve the contents of the `build` folder, and activate the honeypot endpoints. You can now access the production app at **http://localhost:3001**.

#### Quick Start (One Command)

If the build already exists, simply run:

```bash
node server.js
```

#### Checking Server Status

To check if the server is running on port 3001:

```bash
lsof -ti:3001
```

To stop the server (if needed):

```bash
kill $(lsof -ti:3001)
```



## Testing the Honeypot Endpoints

Once the production server is running, you can test the trap endpoints to see how they detect and log bot activity.

### Prerequisites

- Production server must be running on port 3001
- Open a separate terminal for testing commands

### 1. Trigger the Link Trap

Open a new terminal and use `curl` to simulate a bot visiting the forbidden link:

```bash
curl -i http://localhost:3001/photo/exclusive-deal-dont-click
```

**Expected Response:**
- HTTP Status: `200 OK`
- Content-Type: `text/html`
- Body: A convincing dummy page showing an "Exclusive Deal" for a stock photo

**Server Log Output:**
```
---
🪤 LINK TRAP SPRUNG!
  - IP Address: ::1
  - User-Agent: curl/7.79.1
  - Timestamp: 2023-10-27T...
---
```

### 2. Trigger the Image Trap

Similarly, simulate a bot downloading the forbidden image:

```bash
curl http://localhost:3001/images/trap-image.jpg
```

**Expected Response:**
- HTTP Status: `200 OK`
- Content-Type: `image/gif`
- Body: 1x1 transparent pixel (makes the request appear successful to the bot)

**Server Log Output:**
```
---
🪤 IMAGE TRAP SPRUNG!
  - IP Address: ::1
  - User-Agent: curl/7.79.1
  - Timestamp: 2023-10-27T...
---
```

### 3. Testing with Custom User-Agent

You can test with different user-agent strings to simulate various bots:

```bash
curl -A "BadBot/1.0" http://localhost:3001/photo/exclusive-deal-dont-click
curl -A "ImageScraper/2.0" http://localhost:3001/images/trap-image.jpg
```

The server will log the custom user-agent, helping you identify different types of scrapers.

### 4. Simulate a Scraper with the Selector Script



The `demo/selector.js` script simulates a simple scraper that extracts all image URLs from elements with the class `card`.



To run it:

1.  Make sure the production server is running (`npm run server`).

2.  Open **http://localhost:3001** in your browser.

3.  Open the developer console, paste the contents of `demo/selector.js`, and press Enter.



You will see an array of five URLs logged, including the trap URL (`http://localhost:3001/images/trap-image.jpg`), proving that a scraper sees all the data.

### Summary of Trap Endpoints

| Endpoint | Purpose | Response | Detection Method |
|----------|---------|----------|------------------|
| `/photo/exclusive-deal-dont-click` | Link trap | 200 OK (Dummy HTML page) | Bots following hidden href links |
| `/images/trap-image.jpg` | Image trap | 200 OK (Fox JPEG image) | Bots scraping image src attributes |

**Key Points:**
- Normal browsers won't trigger these traps due to CSS hiding (`display: none`) and lazy loading
- All trap requests are logged with IP address, user-agent, and timestamp
- Both traps return 200 OK responses to appear legitimate and avoid alerting sophisticated scrapers
- The link trap serves a convincing HTML page with an "exclusive deal" offer
- The image trap serves an actual fox JPEG image (not a 1x1 pixel) to look authentic

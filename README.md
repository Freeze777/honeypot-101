# 🪤 Honey-Trap: A React Honeypot Demonstration

This project is a simple React application demonstrating a client-side honeypot technique to detect and trap web scrapers. It renders a gallery of images for users while hiding a "trap" link that only bots are likely to interact with.

## How It Works

The application uses CSS to hide a link from human users while keeping it present in the DOM. Scrapers that parse the raw HTML will discover and follow this link, revealing themselves.

- **Visible Content:** A grid of images is displayed to regular users.
- **Hidden Trap:** An invisible component (`HoneypotCard`) containing a special link is rendered within the grid.
- **Detection:** Any server requests to the trap link's URL (`/photo/exclusive-deal-dont-click`) can be logged and identified as bot activity.

## Project Structure

```
src/
├── data/
│   └── mockImages.js       # Contains data for both real and trap images
├── components/
│   └── HoneypotCard.jsx    # The invisible trap component
└── App.js                  # The main application component that renders the gallery
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository (or download the source code).
2. Navigate to the project directory:
   ```bash
   cd honeypot-101
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the development server, run:

```bash
npm start
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## How to See the Trap

1. Open the application in your browser.
2. Right-click on the page and select "Inspect" to open the developer tools.
3. In the "Elements" tab, inspect the contents of the `<div class="gallery-grid">`.
4. You will see five child elements, one of which has `style="display: none;"`. This is the honeypot.

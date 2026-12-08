# Blah Blah Store

A modern, responsive e-commerce storefront built with **React**, **React Router**, and **Vite**, powered by the [Fake Store API](https://fakestoreapi.com/) with an offline-safe local catalog fallback.

## Features

- **Product Catalog & Discovery**: Fetches live products and categories from Fake Store API with an automatic 12-item local fallback catalog (`src/data/fallbackProducts.js`) if the API is unavailable, plus inline SVG image fallbacks for broken images.
- **Filter, Search & Sort**: Filter products by category pills (`All`, `electronics`, `jewelery`, `men's clothing`, `women's clothing`), search live by product title, and sort by featured order or price (Low to High / High to Low).
- **Product Details Page**: Dedicated view for each item (`/product/:id`) displaying full descriptions, pricing, star ratings, review counts, and instant add-to-bag confirmation feedback.
- **Persistent Shopping Bag**: Global cart state powered by React Context (`CartContext`) and synced to `localStorage`, supporting adding items, incrementing/decrementing quantities, removing individual items, and clearing the bag.
- **Checkout Preview & Order Confirmation**: Order summary with live subtotals, complimentary shipping display, and an accessible Order Confirmation modal generating a unique `BBS-XXXXXX` order ID.
- **Graceful UI States**: Dedicated loading spinners, retryable error states, empty-cart guidance, and a custom 404 Not Found page.
- **Warm Editorial Styling**: Custom responsive CSS theme built with CSS custom properties (warm canvas, stone borders, terracotta and sage accents).

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Linting**: [Oxlint](https://oxc.rs/)
- **Styling**: Plain CSS with CSS custom properties
- **Data Source**: [Fake Store API](https://fakestoreapi.com/) + local fallback catalog

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── ErrorMessage.jsx    # Retryable error banner
│   │   ├── Loader.jsx          # Loading spinner state
│   │   ├── Navbar.jsx          # Sticky header with live bag count badge
│   │   └── ProductCard.jsx     # Catalog card with fallback image & quick add
│   ├── context/
│   │   └── CartContext.jsx     # Cart state & localStorage persistence
│   ├── data/
│   │   └── fallbackProducts.js # 12-item offline fallback catalog & categories
│   ├── pages/
│   │   ├── Cart.jsx            # Shopping bag, summary & order confirmation modal
│   │   ├── Home.jsx            # Catalog grid, category filters, search & sort
│   │   ├── NotFound.jsx        # 404 fallback page
│   │   └── ProductDetails.jsx  # Single product detail view
│   ├── App.jsx                 # Route definitions & layout shell
│   ├── index.css               # Global styles & design tokens
│   └── main.jsx                # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

## Routes

| Path | Page | Description |
| --- | --- | --- |
| `/` | `Home` | Product catalog with category filtering, search, and price sorting |
| `/product/:id` | `ProductDetails` | Detailed product view with rating, description, and add-to-bag |
| `/cart` | `Cart` | Shopping bag management, order summary, and order confirmation modal |
| `*` | `NotFound` | 404 page with navigation back to the catalog |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm`

### Installation & Local Development

1. Clone the repository:

   ```bash
   git clone https://github.com/Mcharuni/Blah-Blah-Store.git
   cd Blah-Blah-Store
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed in your terminal (typically `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |

## License

This project is open source and available for learning and personal portfolio use.

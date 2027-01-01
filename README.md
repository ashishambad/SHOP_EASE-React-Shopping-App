# ShopEASE

A responsive e-commerce web app for electronics, built with React, Vite and Tailwind CSS. Users can browse products, search and filter them, manage a cart and place a demo order.

## Features

- Product listing with name, price, category and description
- Search by product name or description
- Category filter
- Product detail page
- Add to cart, change quantities and remove items
- Live cart count and order total
- Checkout form for delivery details
- Order confirmation screen
- Toast notifications for cart actions
- Responsive layout for mobile and desktop

## Tech Stack

- **React** for the user interface
- **Context API** for cart state
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Vite** for development and builds
- **React Toastify** for notifications
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 20.19+, 22.13+ or 24+
- npm

### Installation

```bash
git clone https://github.com/ashishambad/SHOP_EASE-React-Shopping-App.git
cd SHOP_EASE-React-Shopping-App
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Routes

| Path | Page |
| --- | --- |
| `/` | Product list |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Checkout and order confirmation |

## Project Structure

```text
src/
├── components/   # Navbar, Footer, ProductCard, filters, CartItem
├── context/      # CartContext (cart state and actions)
├── data/         # Product data
├── pages/        # ProductList, ProductDetail, Cart, Checkout, OrderConfirmation
├── App.jsx       # Routes and layout
└── main.jsx      # Entry point
```

## Limitations

This is a front-end demo project:

- No backend, user accounts or real payments
- Product data is stored in a local file
- The cart resets when the page is refreshed
- No confirmation email is actually sent

## Future Improvements

- Save the cart using `localStorage`
- Add a backend and database for products and orders
- Add user authentication
- Integrate a payment gateway in test mode

## Author

**Ashish Ambad**
[GitHub](https://github.com/ashishambad) · [LinkedIn](https://linkedin.com/in/ashish-ambad)

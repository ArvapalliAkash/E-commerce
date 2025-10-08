# ShopEasy - Modern E-Commerce Website

A complete e-commerce website built with HTML, CSS, JavaScript frontend and Node.js backend. Features a modern, responsive design with full shopping cart functionality.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design that works on all devices
- **Product Catalog**: Browse products with category filtering and search
- **Shopping Cart**: Add, remove, and update items with real-time updates
- **Checkout Process**: Complete order placement with customer information
- **RESTful API**: Full backend API with Express.js
- **Session Management**: Cart persistence using session IDs
- **Real-time Updates**: Dynamic cart count and total calculations

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons

### Backend
- Node.js
- Express.js
- RESTful API Design
- JSON Data Storage (in-memory)

## 📁 Project Structure

```
ecommerce-website/
├── public/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # CSS styles
│   └── script.js           # Frontend JavaScript
├── server.js               # Node.js backend server
├── package.json            # Dependencies and scripts
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download the project**
   ```bash
   cd your-project-directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category

### Cart
- `POST /api/cart/add` - Add item to cart
- `GET /api/cart/:sessionId` - Get cart items
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/clear/:sessionId` - Clear cart

### Orders
- `POST /api/orders` - Place new order

## 🎨 Features Overview

### Homepage
- Hero section with call-to-action
- Category showcase with hover effects
- Responsive navigation bar

### Product Catalog
- Grid layout with product cards
- Category filtering buttons
- Search functionality
- Add to cart buttons with stock status

### Shopping Cart
- Slide-out cart sidebar
- Real-time quantity updates
- Item removal functionality
- Total calculation

### Checkout Process
- Customer information form
- Order confirmation
- Cart clearing after successful order

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🎨 Design Features

- **Modern Color Scheme**: Professional blue and green palette
- **Smooth Animations**: CSS transitions and hover effects
- **Typography**: Clean, readable fonts
- **Icons**: Font Awesome integration
- **Grid Layouts**: CSS Grid for product display
- **Flexbox**: For navigation and form layouts

## 🔧 Customization

### Adding New Products
Edit the `products` array in `server.js`:

```javascript
{
  id: 7,
  name: "New Product",
  price: 99.99,
  image: "https://example.com/image.jpg",
  description: "Product description",
  category: "Category",
  stock: 50
}
```

### Styling Changes
Modify `public/styles.css` to customize:
- Colors and themes
- Layout and spacing
- Typography
- Animations

### Adding New Categories
1. Add category to products in `server.js`
2. Add category card in `index.html`
3. Add filter button in `index.html`
4. Update JavaScript filtering logic

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Variables
- `PORT`: Server port (default: 3000)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify Node.js version compatibility
4. Check if port 3000 is available

## 🔮 Future Enhancements

- User authentication and accounts
- Payment gateway integration
- Product reviews and ratings
- Admin dashboard
- Database integration (MongoDB/PostgreSQL)
- Email notifications
- Order tracking
- Wishlist functionality

---

**Happy Shopping! 🛍️**

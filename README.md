# 🛍️ StyleCart - Professional E-Commerce Platform

A production-ready e-commerce platform built with **Node.js**, **Express**, and **Vanilla JavaScript**. Features a professional backend architecture with Models, Services, Handlers, Routers, and Config layers.

![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D12.0.0-brightgreen)
![Express](https://img.shields.io/badge/express-%5E4.18.0-blue)

## 🎯 Features

✨ **Professional Architecture** - Models, Services, Handlers, Routers, Config  
🛍️ **Complete E-Commerce Flow** - Browse, Search, Cart, Checkout, Orders  
💳 **Order Management** - Track orders, update status, manage payments  
📊 **Product Management** - Full CRUD operations with stock management  
🔍 **Advanced Search** - Filter by category, search functionality  
📱 **Responsive Frontend** - Works on all devices  
🚀 **REST API** - Comprehensive API with detailed documentation  
🎨 **Modern UI** - Beautiful gradient design with animations  
⚡ **Fast & Lightweight** - No heavy dependencies  

## 📁 Project Structure

```
stylecart-ecommerce/
├── config/                    # Configuration files
│   ├── config.js             # Main configuration
│   ├── database.js           # Database initialization
│   └── constants.js          # App constants & messages
│
├── models/                    # Data models
│   ├── Product.js            # Product model & validation
│   ├── Cart.js               # Cart model & operations
│   ├── Order.js              # Order model & validation
│   └── User.js               # User model (for future)
│
├── services/                  # Business logic
│   ├── productService.js     # Product operations
│   ├── cartService.js        # Cart operations
│   ├── orderService.js       # Order operations
│   └── (userService.js)      # Coming soon
│
├── handlers/                  # Request handlers (Controllers)
│   ├── productHandler.js     # Product endpoints
│   ├── cartHandler.js        # Cart endpoints
│   └── orderHandler.js       # Order endpoints
│
├── routers/                   # Route definitions
│   ├── productRouter.js      # Product routes
│   ├── cartRouter.js         # Cart routes
│   └── orderRouter.js        # Order routes
│
├── middleware/                # Custom middleware
│   ├── errorHandler.js       # Error handling
│   └── auth.js               # Authentication (JWT ready)
│
├── public/                    # Frontend files
│   ├── index.html            # Main HTML
│   ├── style.css             # Styles
│   └── script.js             # Frontend JS
│
├── server.js                  # Main server file
├── package.json               # Dependencies
├── .env.example               # Environment variables template
├── API_DOCUMENTATION.md       # Complete API docs
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 12.0.0
- **npm** >= 6.0.0

[Download Node.js](https://nodejs.org/)

### Installation

1. **Clone or download the project**
```bash
cd stylecart-ecommerce
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file (optional)**
```bash
cp .env.example .env
```

4. **Start the server**
```bash
npm start
```

5. **Open in browser**
```
👉 http://localhost:3000
```

## 📡 API Documentation

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for detailed API endpoints.

### Quick API Examples

**Get all products:**
```bash
curl http://localhost:3000/api/products
```

**Add to cart:**
```bash
curl -X POST http://localhost:3000/api/cart/cart_123/add \
  -H "Content-Type: application/json" \
  -d '{"productId":"1","quantity":2}'
```

**Create order:**
```bash
curl -X POST http://localhost:3000/api/checkout/cart_123 \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"john@example.com",
    "phone":"+1234567890",
    "address":"123 Main St, City, State 12345"
  }'
```

## 🏗️ Architecture Overview

### Layered Architecture

```
HTTP Request
    ↓
Router (routerName.js)
    ↓
Handler/Controller (handler.js)
    ↓
Service (service.js)
    ↓
Model (model.js)
    ↓
Database/Storage
```

### Data Flow Example: Add to Cart

1. **Router** - Route receives POST request
2. **Handler** - `cartHandler.addToCart()` validates input
3. **Service** - `cartService.addToCart()` executes business logic
4. **Model** - `CartModel.validateQuantity()` validates data
5. **Database** - Save cart to in-memory storage

## 📦 Key Components

### Config Layer
- `config.js` - Centralized configuration
- `database.js` - Database initialization (supports memory, MongoDB, PostgreSQL)
- `constants.js` - Constants, error messages, status codes

### Model Layer
- Validation logic
- Data structure definitions
- Model-specific operations
- No database access

### Service Layer
- Business logic
- Service composition
- Data processing
- Database operations
- Error handling

### Handler Layer
- HTTP request/response handling
- Input validation
- Service invocation
- Response formatting

### Router Layer
- Route definitions
- HTTP method mapping
- Handler binding

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=3000
NODE_ENV=development
DB_TYPE=memory
JWT_SECRET=your_secret_key
```

### Supported Databases

- **Memory** (default, for development)
- **MongoDB** (configuration ready)
- **PostgreSQL** (configuration ready)

## 📝 Sample Data

The app includes 8 sample products:
- Premium Wireless Headphones ($79.99)
- Classic Cotton T-Shirt ($29.99)
- Stylish Running Shoes ($89.99)
- Designer Sunglasses ($149.99)
- Smartwatch Pro ($199.99)
- Leather Backpack ($59.99)
- Casual Jeans ($49.99)
- Portable Speaker ($69.99)

## 🛠️ Development

### File Organization Best Practices

```
config/      - Read-only configuration
models/      - Pure data/validation logic
services/    - Stateless business logic
handlers/    - HTTP layer
routers/     - Route mapping
middleware/  - Cross-cutting concerns
public/      - Frontend assets
```

### Adding a New Feature

Example: Adding a `User` service

1. **Create Model** → `models/User.js`
2. **Create Service** → `services/userService.js`
3. **Create Handler** → `handlers/userHandler.js`
4. **Create Router** → `routers/userRouter.js`
5. **Mount Router** → `server.js`

## 🧪 Testing

### Test API Endpoints

```bash
# Get products
curl http://localhost:3000/api/products

# Search products
curl http://localhost:3000/api/products/search?q=headphones

# Get featured products
curl http://localhost:3000/api/products/featured

# Health check
curl http://localhost:3000/api/health
```

## 🚨 Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message",
  "details": "Additional details (development only)"
}
```

Status codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## 📈 Scalability Roadmap

- [x] Modular architecture
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] JWT authentication
- [ ] Role-based access control
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Admin dashboard
- [ ] Advanced caching
- [ ] Rate limiting
- [ ] Comprehensive logging
- [ ] Unit & integration tests
- [ ] CI/CD pipeline

## 🔐 Security Features (Ready for Implementation)

- JWT token validation middleware
- Input validation & sanitization
- CORS configuration
- Error message sanitization
- Request logging
- Rate limiting (express-rate-limit ready)

## 📚 Documentation

- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - Complete API reference
- [.env.example](.env.example) - Environment variables
- Code comments - Inline documentation

## 🤝 Contributing

This is a learning project. Feel free to fork, modify, and learn!

### Development Tips

1. Use `nodemon` for auto-restart during development
2. Check logs in console for request tracking
3. Use Postman/cURL to test API endpoints
4. Maintain separation of concerns

## 📄 License

MIT License - Use freely for personal and commercial projects

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [REST API Best Practices](https://restfulapi.net/)
- [Clean Code Architecture](https://blog.cleancoder.com/)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change PORT in .env or config/config.js
PORT=5000
```

### Dependencies Error
```bash
npm install --force
# or
rm -r node_modules package-lock.json && npm install
```

### Database Connection Error
```bash
# Ensure DB_TYPE=memory in .env for development
DB_TYPE=memory
```

## 📞 Support

Issues? Check:
1. `.env` configuration
2. Node.js version compatibility
3. Port availability
4. Console error messages
5. API_DOCUMENTATION.md

## 🌟 Future Enhancements

- Admin panel for product management
- User authentication & profiles
- Wishlist functionality
- Product reviews & ratings
- Advanced search filters
- Multi-currency support
- Email notifications
- SMS notifications
- Real payment processing
- Inventory management
- Analytics dashboard

## 🚀 Deploy to Production

### Heroku
```bash
git push heroku main
```

### AWS/Azure
- Update `config/config.js` with environment variables
- Use managed MongoDB/PostgreSQL
- Set up CI/CD pipeline
- Configure error logging (Sentry, LogRocket)

### Docker
Add Dockerfile for containerization

## ❤️ Built with Love

Created as a modern e-commerce learning platform. Use it, learn from it, and build something great!

**Happy Coding!** 🎉

---

*Last Updated: June 2026 | Version: 1.0.0*

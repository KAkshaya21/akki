// ===== STYLECART ECOMMERCE SERVER =====
// Entry point for the Express application

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

// Import configuration
const config = require('./config/config');
const { initializeDatabase } = require('./config/database');

// Import models
const ProductModel = require('./models/Product');

// Import services
const ProductService = require('./services/productService');
const CartService = require('./services/cartService');
const OrderService = require('./services/orderService');

// Import handlers
const ProductHandler = require('./handlers/productHandler');
const CartHandler = require('./handlers/cartHandler');
const OrderHandler = require('./handlers/orderHandler');

// Import routers
const createProductRouter = require('./routers/productRouter');
const createCartRouter = require('./routers/cartRouter');
const createOrderRouter = require('./routers/orderRouter');

// Import middleware
const ErrorHandler = require('./middleware/errorHandler');

// Initialize Express app
const app = express();
const PORT = config.server.port;
const HOST = config.server.host;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ===== INITIALIZE DATABASE AND SERVICES =====
let database;
let productService;
let cartService;
let orderService;
let productHandler;
let cartHandler;
let orderHandler;

// Initialize on startup
(async () => {
  try {
    database = await initializeDatabase();
    
    // Initialize services
    productService = new ProductService(database);
    cartService = new CartService(database, productService);
    orderService = new OrderService(database, cartService, productService);

    // Initialize handlers
    productHandler = new ProductHandler(productService);
    cartHandler = new CartHandler(cartService);
    orderHandler = new OrderHandler(orderService);

    // Initialize sample products
    productService.initializeProducts();

    // Setup routes
    app.use('/api/products', createProductRouter(productHandler));
    app.use('/api/cart', createCartRouter(cartHandler));
    app.use('/api/orders', createOrderRouter(orderHandler));

    // Health check endpoint
    app.get('/api/health', (req, res) => {
      res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date(),
        environment: config.server.environment
      });
    });

    // Serve index.html for root path
    app.get('/', (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'index.html'));
    });

    // API documentation
    app.get('/api', (req, res) => {
      res.json({
        message: 'StyleCart E-Commerce API',
        version: config.app.version,
        baseUrl: `http://${HOST}:${PORT}/api`,
        endpoints: {
          products: '/products',
          cart: '/cart/:cartId',
          orders: '/orders'
        },
        documentation: 'See README.md for detailed API documentation'
      });
    });

    // Error handling
    app.use(ErrorHandler.notFoundHandler);
    app.use(ErrorHandler.globalErrorHandler);

    // Start server
    app.listen(PORT, HOST, () => {
      console.log(`
╔════════════════════════════════════════════╗
║          🛍️  STYLECART ECOMMERCE 🛍️         ║
║                                            ║
║  ✅ Server is running successfully!        ║
║  📍 URL: http://${HOST}:${PORT}               ║
║  🔧 Environment: ${config.server.environment}                  ║
║  📦 Database: ${config.database.type}                    ║
║                                            ║
║  🛒 Frontend: http://${HOST}:${PORT}               ║
║  📡 API: http://${HOST}:${PORT}/api                   ║
║  ⚕️ Health: http://${HOST}:${PORT}/api/health          ║
║                                            ║
║  Press Ctrl+C to stop the server          ║
╚════════════════════════════════════════════╝
      `);
    });

  } catch (error) {
    console.error('❌ Failed to initialize server:', error);
    process.exit(1);
  }
})();

module.exports = app;

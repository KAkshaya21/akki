# 📚 StyleCart API Documentation

## Base URL
```
http://localhost:3000/api
```

## Health Check
```
GET /health
```

### Response
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-06-15T12:00:00Z",
  "environment": "development"
}
```

---

## 🛍️ PRODUCTS API

### Get All Products
```
GET /products
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Premium Wireless Headphones",
      "price": 79.99,
      "category": "Electronics",
      "image": "🎧",
      "description": "High-quality wireless headphones...",
      "stock": 50,
      "rating": 4.5,
      "reviews": 128
    }
  ],
  "count": 8
}
```

---

### Search Products
```
GET /products/search?q=headphones
```

**Query Parameters:**
- `q` (string) - Search query

**Response:**
```json
{
  "success": true,
  "data": [...],
  "count": 1,
  "query": "headphones"
}
```

---

### Get Products by Category
```
GET /products/category/Electronics
```

**Response:**
```json
{
  "success": true,
  "data": [...],
  "count": 3,
  "category": "Electronics"
}
```

---

### Get Featured Products
```
GET /products/featured?limit=6
```

**Query Parameters:**
- `limit` (number) - Number of products to return (default: 6)

---

### Get Single Product
```
GET /products/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Premium Wireless Headphones",
    "price": 79.99,
    ...
  }
}
```

---

### Check Product Availability
```
GET /products/:id/availability?quantity=5
```

**Query Parameters:**
- `quantity` (number) - Quantity to check

**Response:**
```json
{
  "success": true,
  "available": true,
  "reason": "Product is available"
}
```

---

## 🛒 SHOPPING CART API

### Get Cart
```
GET /cart/:cartId
```

**Response:**
```json
{
  "success": true,
  "data": {
    "cartId": "cart_1234567890",
    "items": [
      {
        "id": "item_1",
        "productId": "1",
        "name": "Premium Wireless Headphones",
        "price": 79.99,
        "image": "🎧",
        "quantity": 2,
        "subtotal": 159.98
      }
    ],
    "summary": {
      "subtotal": 159.98,
      "tax": 16.00,
      "shipping": 5.00,
      "total": 180.98,
      "itemCount": 2
    }
  }
}
```

---

### Get Cart Summary
```
GET /cart/:cartId/summary
```

**Response:**
```json
{
  "success": true,
  "data": {
    "itemCount": 2,
    "items": [...],
    "totals": {
      "subtotal": 159.98,
      "tax": 16.00,
      "shipping": 5.00,
      "total": 180.98
    }
  }
}
```

---

### Add Item to Cart
```
POST /cart/:cartId/add
Content-Type: application/json

{
  "productId": "1",
  "quantity": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product added to cart",
  "data": {
    "cartId": "cart_1234567890",
    "items": [...],
    "summary": {...}
  }
}
```

---

### Update Cart Item Quantity
```
POST /cart/:cartId/update/:productId
Content-Type: application/json

{
  "quantity": 3
}
```

---

### Remove Item from Cart
```
POST /cart/:cartId/remove/:productId
```

---

### Clear Cart
```
POST /cart/:cartId/clear
```

**Response:**
```json
{
  "success": true,
  "message": "Cart cleared",
  "data": {
    "cartId": "cart_1234567890",
    "items": [],
    "summary": {
      "subtotal": 0,
      "tax": 0,
      "shipping": 0,
      "total": 0,
      "itemCount": 0
    }
  }
}
```

---

### Validate Cart
```
POST /cart/:cartId/validate
```

**Response:**
```json
{
  "success": true,
  "valid": true,
  "error": null,
  "data": {...}
}
```

---

## 💳 ORDERS API

### Create Order (Checkout)
```
POST /checkout/:cartId
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "address": "123 Main Street, City, State 12345"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "orderId": "550e8400-e29b-41d4-a716-446655440000",
    "orderNumber": "ORDER-1718452800000",
    "customer": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "address": "123 Main Street, City, State 12345"
    },
    "items": [...],
    "totals": {
      "subtotal": 159.98,
      "tax": 16.00,
      "shipping": 5.00,
      "total": 180.98
    },
    "trackingNumber": "TRACK-1718452800000-abc123def",
    "status": "Pending",
    "createdAt": "2026-06-15T12:00:00Z",
    "deliveryEstimate": "2026-06-22T12:00:00Z"
  }
}
```

---

### Get All Orders
```
GET /orders
```

Or with pagination:
```
GET /orders?page=1&limit=20
```

---

### Get Order by ID
```
GET /orders/:orderId
```

---

### Get Order by Order Number
```
GET /orders/number/ORDER-1718452800000
```

---

### Get Orders by Customer Email
```
GET /orders/customer/john@example.com
```

---

### Update Order Status
```
PUT /orders/:orderId/status
Content-Type: application/json

{
  "status": "Shipped"
}
```

**Valid Statuses:**
- `Pending`
- `Processing`
- `Shipped`
- `Delivered`
- `Cancelled`
- `Returned`

---

### Update Payment Status
```
POST /orders/:orderId/payment-status
Content-Type: application/json

{
  "paymentStatus": "Completed"
}
```

**Valid Statuses:**
- `Pending`
- `Completed`
- `Failed`
- `Refunded`

---

### Add Note to Order
```
POST /orders/:orderId/notes
Content-Type: application/json

{
  "note": "Customer called regarding delivery date"
}
```

---

### Cancel Order
```
POST /orders/:orderId/cancel
Content-Type: application/json

{
  "reason": "Customer requested cancellation"
}
```

---

### Get Order Statistics
```
GET /orders/statistics
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalOrders": 15,
    "totalRevenue": 2709.70,
    "averageOrderValue": 180.65,
    "statusBreakdown": {
      "Pending": 2,
      "Processing": 3,
      "Shipped": 5,
      "Delivered": 4,
      "Cancelled": 1,
      "Returned": 0
    },
    "recentOrders": [...]
  }
}
```

---

### Search Orders
```
GET /orders/search?q=ORDER-1718452800000
```

**Query Parameters:**
- `q` (string) - Search by order number, email, customer name, phone, or tracking number

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Invalid input provided",
  "errors": ["Field X is required", "Field Y must be a number"]
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error",
  "details": "Error message (only in development mode)"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## Rate Limiting
Currently no rate limiting is applied. In production, implement rate limiting using `express-rate-limit`.

---

## Authentication
Currently no authentication is required. In production:
1. Implement JWT token-based authentication
2. Add role-based access control (Admin, Vendor, Customer)
3. Protect sensitive endpoints

---

## Data Validation Rules

### Customer Information
- **Name**: Minimum 2 characters
- **Email**: Valid email format
- **Phone**: Valid phone format (7-20 digits)
- **Address**: Minimum 5 characters

### Product Stock
- **Quantity**: Minimum 1, Maximum 999

### Order
- Minimum 1 item in cart required
- All cart items must be in stock

---

## Testing

### Example Requests Using cURL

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

**Checkout:**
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

---

## Future Enhancements

- ✅ JWT Authentication
- ✅ Role-based Access Control
- ✅ Database Integration (MongoDB, PostgreSQL)
- ✅ Payment Gateway Integration (Stripe, PayPal)
- ✅ Email Notifications
- ✅ Rate Limiting
- ✅ API Documentation (Swagger/OpenAPI)
- ✅ Unit & Integration Testing
- ✅ CI/CD Pipeline

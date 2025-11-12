# 💎 Jewelry Showcase - Backend API

Complete REST API for managing jewelry products, categories, subcategories, stones, and settings.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/jewelry_showcase
JWT_SECRET=your_jwt_secret_key_change_this_in_production
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NODE_ENV=development
```

3. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 📦 API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin (initial setup)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin (Protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Protected)
- `PUT /api/categories/:id` - Update category (Protected)
- `DELETE /api/categories/:id` - Delete category (Protected)

### Subcategories
- `GET /api/subcategories` - Get all subcategories (supports ?categoryId filter)
- `GET /api/subcategories/:id` - Get single subcategory
- `POST /api/subcategories` - Create subcategory (Protected)
- `PUT /api/subcategories/:id` - Update subcategory (Protected)
- `DELETE /api/subcategories/:id` - Delete subcategory (Protected)

### Stones
- `GET /api/stones` - Get all stones
- `GET /api/stones/:id` - Get single stone
- `POST /api/stones` - Create stone (Protected)
- `PUT /api/stones/:id` - Update stone (Protected)
- `DELETE /api/stones/:id` - Delete stone (Protected)

### Products
- `GET /api/products` - Get all products (supports filters: category, subcategory, color, carat, stone, featured, search)
- `GET /api/products/:id` - Get single product
- `GET /api/products/slug/:slug` - Get product by slug
- `POST /api/products` - Create product (Protected)
- `PUT /api/products/:id` - Update product (Protected)
- `DELETE /api/products/:id` - Delete product (Protected)

### Settings
- `GET /api/settings` - Get all settings
- `GET /api/settings/:key` - Get setting by key
- `PUT /api/settings` - Update or create setting (Protected)
- `DELETE /api/settings/:key` - Delete setting (Protected)

## 🔐 Authentication

Protected routes require JWT token in Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📝 Example Requests

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "yourpassword"}'
```

### Create Category
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name": "Rings", "description": "Beautiful gold rings"}'
```

### Get Products with Filters
```bash
curl "http://localhost:5000/api/products?category=CATEGORY_ID&color=Yellow&carat=22k"
```

## 🗄️ Database Models

### Product Schema
```javascript
{
  title: String,
  category: ObjectId (ref: Category),
  subcategory: ObjectId (ref: Subcategory),
  colors: [String] (Yellow, Rose, White, Black),
  carat: String (10k, 14k, 18k, 22k),
  stones: [ObjectId] (ref: Stone),
  price: Number,
  description: String,
  photos: [{ url, publicId }],
  isActive: Boolean,
  isFeatured: Boolean
}
```

## 🛠️ Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- Cloudinary for image uploads
- bcryptjs for password hashing

## 📄 License
MIT


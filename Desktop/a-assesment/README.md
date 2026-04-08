# Product CRUD REST API

Production-ready Product Management API built with Node.js, Express, MongoDB, and Mongoose using MVC architecture.

## Tech Stack

- Express
- Mongoose
- dotenv
- EJS
- Helmet, CORS, Morgan
- express-rate-limit
- Nodemon

## Project Structure

`src/config` - Database connection  
`src/models` - Mongoose models  
`src/controllers` - Business logic  
`src/routes` - Route definitions  
`src/middlewares` - Error and 404 handlers  
`src/utils` - Query helper for search/filter/sort/pagination

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example`:

```bash
PORT=5000
NODE_ENV=development
MONGO_URL="mongodb+srv://ranitofficial1234_db_user:ydeBce0P1kanXGND@cluster0.potxwmo.mongodb.net/?appName=Cluster0"
```

3. Run dev server:

```bash
npm run dev
```

## API Base URL

`http://localhost:5000/api/v1/products`

## Endpoints

- `POST /api/v1/products` - Create product
- `GET /api/v1/products` - Get all products with filters
- `GET /api/v1/products/:id` - Get single product
- `PUT /api/v1/products/:id` - Update product
- `DELETE /api/v1/products/:id` - Soft delete product (`isDeleted=true`)

## Query Features

### Pagination

- `?page=1&limit=10`

### Search (text index)

- `?search=nike running`

### Filters

- `?category=Shoes`
- `?brand=Nike`
- `?status=active`
- `?minPrice=50&maxPrice=200`
- `?minRating=4`

### Sorting

- `?sort=price` (ascending)
- `?sort=-price` (descending)
- `?sort=-createdAt` (newest first)

### Select Fields

- `?fields=name,price,brand,status`

## Product Model Highlights

- Multi-variant support (`size`, `color`, `stock`, `price`, `sku`)
- Multiple product images
- Category + subcategory mapping
- Ratings metadata
- SEO slug generation from name
- Status management (`draft`, `active`, `archived`)
- Soft delete support (`isDeleted`)

## Indexing

- Text index on `name`, `description`, `tags`
- Unique index on `slug`
- Index on `price`, `category`, `brand`, `ratings.average`, `status`
- Sparse unique index on `variants.sku`

## Postman

Import file: `postman/Product-CRUD-API.postman_collection.json`

# Project Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- MySQL Server running
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

This will install:
- **express**: Web framework
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variables
- **multer**: File upload handling
- **@prisma/client**: Prisma ORM client (v6.19.0)
- **prisma**: Prisma CLI (v6.19.0)
- **nodemon**: Auto-restart on file changes (dev)
- **tsx**: TypeScript executor for running .ts/.js files

### 2. Configure Database
Ensure your MySQL database is running and update `.env` file:
```env
DATABASE_URL="mysql://root:password123@localhost:3306/TPM2"
PORT=3000
```

### 3. Setup Prisma
Generate Prisma client:
```bash
npx prisma generate
```

Create database tables:
```bash
npx prisma migrate dev --name init
```

### 4. Seed Database
Populate the database with sample data:
```bash
npm run seed
```

This will create:
- 5 Categories (Electronics, Fashion, Books, Home & Living, Sports)
- 20+ Products with sample data

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```
The server will start on `http://localhost:3000`

### Production Mode
```bash
npm start
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run the application |
| `npm run dev` | Run with nodemon (auto-reload) |
| `npm run seed` | Seed the database with sample data |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Create/update database tables |

## API Endpoints

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Products
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (with image upload)
- `PUT /api/products/:id` - Update product (with image upload)
- `DELETE /api/products/:id` - Delete product

## Project Structure

```
TPM2/
├── app.js                 # Main application file
├── package.json          # Dependencies and scripts
├── .env                  # Environment variables
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.js           # Database seeding script
├── src/
│   ├── config/
│   │   └── multer.js     # File upload configuration
│   ├── controllers/
│   │   ├── categoryController.js
│   │   └── productController.js
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── routes/
│   │   ├── index.js
│   │   ├── categoryRoutes.js
│   │   └── productRoutes.js
│   └── utils/
│       ├── prismaClient.js
│       └── helpers.js
└── uploads/              # Uploaded images directory
```

## Notes

- All files use ES6 modules (`import`/`export`)
- The project uses tsx for running TypeScript/JavaScript files
- Prisma is configured to auto-seed on migration
- Images are stored in the `uploads/` directory
- Maximum file size for uploads: 5MB

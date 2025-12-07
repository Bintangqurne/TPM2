# Quick Start Guide

## One-Time Setup

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Create database and tables
npx prisma migrate dev --name init

# 4. Seed database with sample data
npm run seed
```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```
Server runs on: `http://localhost:3000`

### Production Mode
```bash
npm start
```

## Useful Commands

```bash
# View database in Prisma Studio
npx prisma studio

# Create a new migration
npx prisma migrate dev --name <migration_name>

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Run seed script
npm run seed
```

## Project Info

- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Prisma v6.19.0
- **Module System**: ES6 (import/export)
- **File Upload**: Multer (max 5MB)
- **Runtime**: Node.js with tsx support

## API Base URL
```
http://localhost:3000/api
```

## Database Connection
```
mysql://root:password123@localhost:3306/TPM2
```

Update the `DATABASE_URL` in `.env` if your credentials are different.

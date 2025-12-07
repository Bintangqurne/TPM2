# API Quick Reference - TPM2 Project

## 🚀 Base URL
```
http://localhost:3000/api
```

---

## 📋 CATEGORIES

### GET All
```
GET /api/categories
```
**Response:** Array of categories

### GET by ID
```
GET /api/categories/:id
```
**Response:** Single category with products

### POST Create
```
POST /api/categories
Content-Type: application/json

{
  "name": "string (required)",
  "description": "string (optional)"
}
```
**Response:** Created category

### PUT Update
```
PUT /api/categories/:id
Content-Type: application/json

{
  "name": "string (optional)",
  "description": "string (optional)"
}
```
**Response:** Updated category

### DELETE
```
DELETE /api/categories/:id
```
**Response:** Success message

---

## 📦 PRODUCTS

### GET All (Paginated)
```
GET /api/products?page=1&limit=10
```
**Query Params:**
- `page` (default: 1)
- `limit` (default: 10)

**Response:** Products array + pagination info

### GET by ID
```
GET /api/products/:id
```
**Response:** Single product with category

### POST Create
```
POST /api/products
Content-Type: multipart/form-data

Form Fields:
- name (string, required)
- description (string, optional)
- price (number, required)
- stock (integer, optional)
- categoryId (integer, required)
- image (file, optional - max 5MB)
```
**Response:** Created product

### PUT Update
```
PUT /api/products/:id
Content-Type: multipart/form-data

Form Fields:
- name (string, optional)
- description (string, optional)
- price (number, optional)
- stock (integer, optional)
- categoryId (integer, optional)
- image (file, optional - max 5MB)
```
**Response:** Updated product

### DELETE
```
DELETE /api/products/:id
```
**Response:** Success message

---

## 🧪 Quick Test Commands

### Categories
```bash
# Get all
curl http://localhost:3000/api/categories

# Create
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","description":"Desc"}'

# Update
curl -X PUT http://localhost:3000/api/categories/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated"}'

# Delete
curl -X DELETE http://localhost:3000/api/categories/1
```

### Products
```bash
# Get all
curl "http://localhost:3000/api/products?page=1&limit=10"

# Create
curl -X POST http://localhost:3000/api/products \
  -F "name=Product" \
  -F "price=100000" \
  -F "categoryId=1" \
  -F "image=@image.jpg"

# Update
curl -X PUT http://localhost:3000/api/products/1 \
  -F "name=Updated" \
  -F "price=150000"

# Delete
curl -X DELETE http://localhost:3000/api/products/1
```

---

## ✅ Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Server Error |

---

## 📊 Response Format

**Success:**
```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "..."
}
```

---

## 🖼️ Image Upload

**Supported:** JPEG, JPG, PNG, GIF, WebP
**Max Size:** 5MB
**Location:** `/uploads`

---

## 📱 Pagination

**Default:** page=1, limit=10

**Response includes:**
```json
{
  "pagination": {
    "total": 20,
    "page": 1,
    "limit": 10,
    "totalPages": 2,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

## 🔗 Related Endpoints

**Get category with products:**
```
GET /api/categories/1
```

**Get product with category:**
```
GET /api/products/1
```

**Get all products from category:**
```
GET /api/products?page=1&limit=100
(then filter by categoryId in response)
```

---

## ⚡ Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| Category not found | ID tidak ada | Cek ID dengan GET /api/categories |
| Cannot delete category | Ada produk | Hapus produk dulu |
| Name is required | Field kosong | Isi field yang required |
| File size too large | > 5MB | Gunakan file < 5MB |
| Invalid file type | Format salah | Gunakan jpeg/jpg/png/gif/webp |

---

## 🎯 Workflow Examples

### Create Product with Category
```
1. POST /api/categories (create category)
2. POST /api/products (create product, use categoryId from step 1)
3. GET /api/products/1 (verify product)
```

### Update Product Image
```
1. PUT /api/products/1 (upload new image)
2. GET /api/products/1 (verify new image)
```

### Pagination
```
1. GET /api/products?page=1&limit=10 (get first 10)
2. GET /api/products?page=2&limit=10 (get next 10)
```

---

## 📞 Support

For issues or questions, refer to:
- `API_DOCUMENTATION.md` - Full documentation
- `API_TESTING_GUIDE.md` - Testing examples
- `SETUP.md` - Setup instructions

---

**Version:** 1.0.0
**Last Updated:** December 7, 2025

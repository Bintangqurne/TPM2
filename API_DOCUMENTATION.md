# API Documentation - TPM2 Project

## Base URL
```
http://localhost:3000/api
```

## Authentication
Tidak ada authentication yang diperlukan untuk semua endpoint.

---

## 📁 CATEGORIES ENDPOINTS

### 1. Get All Categories
**Endpoint:** `GET /api/categories`

**Description:** Mengambil semua kategori produk

**Request:**
```bash
curl -X GET http://localhost:3000/api/categories
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Categories retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "_count": {
        "products": 5
      },
      "createdAt": "2025-12-07T12:04:00.000Z",
      "updatedAt": "2025-12-07T12:04:00.000Z"
    },
    {
      "id": 2,
      "name": "Fashion",
      "description": "Clothing and accessories",
      "_count": {
        "products": 5
      },
      "createdAt": "2025-12-07T12:04:00.000Z",
      "updatedAt": "2025-12-07T12:04:00.000Z"
    }
  ]
}
```

---

### 2. Get Category by ID
**Endpoint:** `GET /api/categories/:id`

**Description:** Mengambil detail kategori berdasarkan ID

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Category ID |

**Request:**
```bash
curl -X GET http://localhost:3000/api/categories/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Category retrieved successfully",
  "data": {
    "id": 1,
    "name": "Electronics",
    "description": "Electronic devices and gadgets",
    "products": [
      {
        "id": 1,
        "name": "Laptop Gaming ASUS ROG",
        "description": "High-performance gaming laptop with RTX 4060",
        "price": "25000000.00",
        "stock": 15,
        "image": "uploads/product-1.jpg",
        "categoryId": 1,
        "createdAt": "2025-12-07T12:04:00.000Z",
        "updatedAt": "2025-12-07T12:04:00.000Z"
      }
    ],
    "_count": {
      "products": 5
    },
    "createdAt": "2025-12-07T12:04:00.000Z",
    "updatedAt": "2025-12-07T12:04:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Category not found"
}
```

---

### 3. Create Category
**Endpoint:** `POST /api/categories`

**Description:** Membuat kategori baru

**Request Body:**
```json
{
  "name": "Books",
  "description": "Books and educational materials"
}
```

**Request:**
```bash
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Books",
    "description": "Books and educational materials"
  }'
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "id": 6,
    "name": "Books",
    "description": "Books and educational materials",
    "createdAt": "2025-12-07T13:00:00.000Z",
    "updatedAt": "2025-12-07T13:00:00.000Z"
  }
}
```

**Validation Error (400 Bad Request):**
```json
{
  "success": false,
  "message": "Name is required"
}
```

---

### 4. Update Category
**Endpoint:** `PUT /api/categories/:id`

**Description:** Mengupdate kategori yang sudah ada

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Category ID |

**Request Body:**
```json
{
  "name": "Books Updated",
  "description": "All kinds of books"
}
```

**Request:**
```bash
curl -X PUT http://localhost:3000/api/categories/6 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Books Updated",
    "description": "All kinds of books"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Category updated successfully",
  "data": {
    "id": 6,
    "name": "Books Updated",
    "description": "All kinds of books",
    "createdAt": "2025-12-07T13:00:00.000Z",
    "updatedAt": "2025-12-07T13:05:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Category not found"
}
```

---

### 5. Delete Category
**Endpoint:** `DELETE /api/categories/:id`

**Description:** Menghapus kategori (hanya jika tidak memiliki produk)

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Category ID |

**Request:**
```bash
curl -X DELETE http://localhost:3000/api/categories/6
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Category deleted successfully",
  "data": null
}
```

**Error Response - Category Not Found (404):**
```json
{
  "success": false,
  "message": "Category not found"
}
```

**Error Response - Category Has Products (400):**
```json
{
  "success": false,
  "message": "Cannot delete category with 5 products. Please delete or reassign products first."
}
```

---

## 📦 PRODUCTS ENDPOINTS

### 1. Get All Products (with Pagination)
**Endpoint:** `GET /api/products`

**Description:** Mengambil semua produk dengan pagination

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | integer | 1 | Nomor halaman |
| limit | integer | 10 | Jumlah item per halaman |

**Request:**
```bash
curl -X GET "http://localhost:3000/api/products?page=1&limit=10"
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": {
    "products": [
      {
        "id": 1,
        "name": "Laptop Gaming ASUS ROG",
        "description": "High-performance gaming laptop with RTX 4060",
        "price": "25000000.00",
        "stock": 15,
        "image": "uploads/product-1.jpg",
        "categoryId": 1,
        "category": {
          "id": 1,
          "name": "Electronics"
        },
        "createdAt": "2025-12-07T12:04:00.000Z",
        "updatedAt": "2025-12-07T12:04:00.000Z"
      },
      {
        "id": 2,
        "name": "iPhone 15 Pro Max",
        "description": "Latest Apple smartphone with A17 chip",
        "price": "20000000.00",
        "stock": 30,
        "image": "uploads/product-2.jpg",
        "categoryId": 1,
        "category": {
          "id": 1,
          "name": "Electronics"
        },
        "createdAt": "2025-12-07T12:04:00.000Z",
        "updatedAt": "2025-12-07T12:04:00.000Z"
      }
    ],
    "pagination": {
      "total": 20,
      "page": 1,
      "limit": 10,
      "totalPages": 2,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

---

### 2. Get Product by ID
**Endpoint:** `GET /api/products/:id`

**Description:** Mengambil detail produk berdasarkan ID

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Product ID |

**Request:**
```bash
curl -X GET http://localhost:3000/api/products/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "id": 1,
    "name": "Laptop Gaming ASUS ROG",
    "description": "High-performance gaming laptop with RTX 4060",
    "price": "25000000.00",
    "stock": 15,
    "image": "uploads/product-1.jpg",
    "categoryId": 1,
    "category": {
      "id": 1,
      "name": "Electronics",
      "description": "Electronic devices and gadgets",
      "createdAt": "2025-12-07T12:04:00.000Z",
      "updatedAt": "2025-12-07T12:04:00.000Z"
    },
    "createdAt": "2025-12-07T12:04:00.000Z",
    "updatedAt": "2025-12-07T12:04:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

---

### 3. Create Product (with Image Upload)
**Endpoint:** `POST /api/products`

**Description:** Membuat produk baru dengan upload gambar

**Request Headers:**
```
Content-Type: multipart/form-data
```

**Request Body (Form Data):**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Nama produk |
| description | string | No | Deskripsi produk |
| price | number | Yes | Harga produk |
| stock | integer | No | Jumlah stok (default: 0) |
| categoryId | integer | Yes | ID kategori |
| image | file | No | File gambar (max 5MB, format: jpeg, jpg, png, gif, webp) |

**Request (using curl):**
```bash
curl -X POST http://localhost:3000/api/products \
  -F "name=New Laptop" \
  -F "description=Powerful laptop for work" \
  -F "price=15000000" \
  -F "stock=20" \
  -F "categoryId=1" \
  -F "image=@/path/to/image.jpg"
```

**Request (using JavaScript/Fetch):**
```javascript
const formData = new FormData();
formData.append('name', 'New Laptop');
formData.append('description', 'Powerful laptop for work');
formData.append('price', '15000000');
formData.append('stock', '20');
formData.append('categoryId', '1');
formData.append('image', fileInput.files[0]);

fetch('http://localhost:3000/api/products', {
  method: 'POST',
  body: formData
})
.then(res => res.json())
.then(data => console.log(data));
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 21,
    "name": "New Laptop",
    "description": "Powerful laptop for work",
    "price": "15000000.00",
    "stock": 20,
    "image": "uploads/image-1733598000000-123456789.jpg",
    "categoryId": 1,
    "category": {
      "id": 1,
      "name": "Electronics"
    },
    "createdAt": "2025-12-07T13:10:00.000Z",
    "updatedAt": "2025-12-07T13:10:00.000Z"
  }
}
```

**Validation Error (400 Bad Request):**
```json
{
  "success": false,
  "message": "Name, price, and categoryId are required"
}
```

**Category Not Found (404):**
```json
{
  "success": false,
  "message": "Category not found"
}
```

**File Size Error (400):**
```json
{
  "success": false,
  "message": "File size too large. Maximum size is 5MB"
}
```

**Invalid File Type (400):**
```json
{
  "success": false,
  "message": "Only image files are allowed (jpeg, jpg, png, gif, webp)"
}
```

---

### 4. Update Product (with Image Upload)
**Endpoint:** `PUT /api/products/:id`

**Description:** Mengupdate produk yang sudah ada (bisa dengan atau tanpa gambar baru)

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Product ID |

**Request Headers:**
```
Content-Type: multipart/form-data
```

**Request Body (Form Data):**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | No | Nama produk |
| description | string | No | Deskripsi produk |
| price | number | No | Harga produk |
| stock | integer | No | Jumlah stok |
| categoryId | integer | No | ID kategori |
| image | file | No | File gambar baru (max 5MB) |

**Request (using curl):**
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -F "name=Updated Laptop" \
  -F "price=16000000" \
  -F "stock=25" \
  -F "image=@/path/to/new-image.jpg"
```

**Request (using JavaScript/Fetch):**
```javascript
const formData = new FormData();
formData.append('name', 'Updated Laptop');
formData.append('price', '16000000');
formData.append('stock', '25');
if (fileInput.files[0]) {
  formData.append('image', fileInput.files[0]);
}

fetch('http://localhost:3000/api/products/1', {
  method: 'PUT',
  body: formData
})
.then(res => res.json())
.then(data => console.log(data));
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": 1,
    "name": "Updated Laptop",
    "description": "High-performance gaming laptop with RTX 4060",
    "price": "16000000.00",
    "stock": 25,
    "image": "uploads/image-1733598100000-987654321.jpg",
    "categoryId": 1,
    "category": {
      "id": 1,
      "name": "Electronics"
    },
    "createdAt": "2025-12-07T12:04:00.000Z",
    "updatedAt": "2025-12-07T13:15:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

---

### 5. Delete Product
**Endpoint:** `DELETE /api/products/:id`

**Description:** Menghapus produk (gambar juga akan dihapus)

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | integer | Yes | Product ID |

**Request:**
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": null
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

---

## 🔍 Root Endpoint

### Get API Info
**Endpoint:** `GET /`

**Description:** Mendapatkan informasi API dan daftar endpoint

**Request:**
```bash
curl -X GET http://localhost:3000/
```

**Response (200 OK):**
```json
{
  "message": "Welcome to Mini Project 2 API",
  "version": "1.0.0",
  "endpoints": {
    "categories": "/api/categories",
    "products": "/api/products"
  }
}
```

---

## 📊 Response Format

Semua response mengikuti format berikut:

**Success Response:**
```json
{
  "success": true,
  "message": "Deskripsi pesan",
  "data": {}
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Deskripsi error"
}
```

---

## ⚠️ Error Codes

| HTTP Code | Description |
|-----------|-------------|
| 200 | OK - Request berhasil |
| 201 | Created - Resource berhasil dibuat |
| 400 | Bad Request - Validasi gagal atau data tidak valid |
| 404 | Not Found - Resource tidak ditemukan |
| 500 | Internal Server Error - Error di server |

---

## 📝 Data Types

### Category Object
```json
{
  "id": "integer",
  "name": "string (max 100 chars)",
  "description": "string (optional)",
  "createdAt": "ISO 8601 datetime",
  "updatedAt": "ISO 8601 datetime"
}
```

### Product Object
```json
{
  "id": "integer",
  "name": "string (max 200 chars)",
  "description": "string (optional)",
  "price": "decimal (15,2)",
  "stock": "integer (default: 0)",
  "image": "string (file path, optional)",
  "categoryId": "integer",
  "category": "Category Object (when included)",
  "createdAt": "ISO 8601 datetime",
  "updatedAt": "ISO 8601 datetime"
}
```

### Pagination Object
```json
{
  "total": "integer - total items",
  "page": "integer - current page",
  "limit": "integer - items per page",
  "totalPages": "integer - total pages",
  "hasNextPage": "boolean",
  "hasPrevPage": "boolean"
}
```

---

## 🖼️ Image Upload

**Supported Formats:**
- JPEG
- JPG
- PNG
- GIF
- WebP

**Max File Size:** 5MB

**Upload Location:** `/uploads` directory

---

## 🚀 Quick Test Examples

### Test dengan Postman

1. **Create Category:**
   - Method: POST
   - URL: `http://localhost:3000/api/categories`
   - Body (JSON):
   ```json
   {
     "name": "Test Category",
     "description": "Test Description"
   }
   ```

2. **Create Product:**
   - Method: POST
   - URL: `http://localhost:3000/api/products`
   - Body (form-data):
     - name: Test Product
     - price: 100000
     - categoryId: 1
     - image: (select file)

3. **Get All Products:**
   - Method: GET
   - URL: `http://localhost:3000/api/products?page=1&limit=10`

---

## 📞 Support

Untuk pertanyaan atau masalah, silakan hubungi tim development.

**Last Updated:** December 7, 2025
**API Version:** 1.0.0

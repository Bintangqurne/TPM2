# API Testing Guide - TPM2 Project

Panduan lengkap untuk testing semua endpoint API dengan berbagai tools.

---

## 🛠️ Tools yang Diperlukan

1. **Postman** - GUI untuk testing API (recommended)
2. **cURL** - Command line tool
3. **Insomnia** - Alternative to Postman
4. **Thunder Client** - VS Code extension
5. **JavaScript Fetch API** - Browser console

---

## 📋 Testing Checklist

### Categories API
- [ ] Get All Categories
- [ ] Get Category by ID
- [ ] Create Category
- [ ] Update Category
- [ ] Delete Category

### Products API
- [ ] Get All Products (with pagination)
- [ ] Get Product by ID
- [ ] Create Product (with image)
- [ ] Update Product (with image)
- [ ] Delete Product

---

## 🚀 Testing dengan cURL

### 1. Get All Categories
```bash
curl -X GET http://localhost:3000/api/categories
```

### 2. Get Category by ID
```bash
curl -X GET http://localhost:3000/api/categories/1
```

### 3. Create Category
```bash
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Electronics",
    "description": "Electronic devices and gadgets"
  }'
```

### 4. Update Category
```bash
curl -X PUT http://localhost:3000/api/categories/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Electronics Updated",
    "description": "Updated description"
  }'
```

### 5. Delete Category
```bash
curl -X DELETE http://localhost:3000/api/categories/1
```

### 6. Get All Products
```bash
curl -X GET "http://localhost:3000/api/products?page=1&limit=10"
```

### 7. Get Product by ID
```bash
curl -X GET http://localhost:3000/api/products/1
```

### 8. Create Product (without image)
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: multipart/form-data" \
  -F "name=New Laptop" \
  -F "description=Powerful laptop" \
  -F "price=15000000" \
  -F "stock=20" \   
  -F "categoryId=1"
```

### 9. Create Product (with image)
```bash
curl -X POST http://localhost:3000/api/products \
  -F "name=New Laptop" \
  -F "description=Powerful laptop" \
  -F "price=15000000" \
  -F "stock=20" \
  -F "categoryId=1" \
  -F "image=@/path/to/image.jpg"
```

### 10. Update Product
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -F "name=Updated Laptop" \
  -F "price=16000000" \
  -F "stock=25"
```

### 11. Update Product (with new image)
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -F "name=Updated Laptop" \
  -F "price=16000000" \
  -F "image=@/path/to/new-image.jpg"
```

### 12. Delete Product
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

---

## 🌐 Testing dengan JavaScript (Browser Console)

### 1. Get All Categories
```javascript
fetch('http://localhost:3000/api/categories')
  .then(res => res.json())
  .then(data => console.log(data));
```

### 2. Create Category
```javascript
fetch('http://localhost:3000/api/categories', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'New Category',
    description: 'Category description'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### 3. Update Category
```javascript
fetch('http://localhost:3000/api/categories/1', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Updated Category',
    description: 'Updated description'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### 4. Delete Category
```javascript
fetch('http://localhost:3000/api/categories/1', {
  method: 'DELETE'
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### 5. Get All Products
```javascript
fetch('http://localhost:3000/api/products?page=1&limit=10')
  .then(res => res.json())
  .then(data => console.log(data));
```

### 6. Get Product by ID
```javascript
fetch('http://localhost:3000/api/products/1')
  .then(res => res.json())
  .then(data => console.log(data));
```

### 7. Create Product (with image)
```javascript
const formData = new FormData();
formData.append('name', 'New Product');
formData.append('description', 'Product description');
formData.append('price', '100000');
formData.append('stock', '50');
formData.append('categoryId', '1');
formData.append('image', fileInput.files[0]); // Select file from input

fetch('http://localhost:3000/api/products', {
  method: 'POST',
  body: formData
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### 8. Update Product
```javascript
const formData = new FormData();
formData.append('name', 'Updated Product');
formData.append('price', '150000');
formData.append('stock', '75');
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

### 9. Delete Product
```javascript
fetch('http://localhost:3000/api/products/1', {
  method: 'DELETE'
})
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## 📮 Testing dengan Postman

### Import Collection
1. Buka Postman
2. Klik "Import" di top-left
3. Pilih file `POSTMAN_COLLECTION.json`
4. Collection akan ter-import otomatis

### Manual Setup

#### 1. Create New Request - Get All Categories
- **Method:** GET
- **URL:** `http://localhost:3000/api/categories`
- **Click Send**

#### 2. Create New Request - Create Category
- **Method:** POST
- **URL:** `http://localhost:3000/api/categories`
- **Headers:** 
  - Key: `Content-Type`
  - Value: `application/json`
- **Body (raw JSON):**
```json
{
  "name": "Books",
  "description": "Books and educational materials"
}
```
- **Click Send**

#### 3. Create New Request - Create Product with Image
- **Method:** POST
- **URL:** `http://localhost:3000/api/products`
- **Headers:** (Postman akan auto-set Content-Type: multipart/form-data)
- **Body (form-data):**
  - Key: `name` | Value: `New Laptop` | Type: Text
  - Key: `description` | Value: `Powerful laptop` | Type: Text
  - Key: `price` | Value: `15000000` | Type: Text
  - Key: `stock` | Value: `20` | Type: Text
  - Key: `categoryId` | Value: `1` | Type: Text
  - Key: `image` | Value: (Select file) | Type: File
- **IMPORTANT:** Jangan set Content-Type header manual, biarkan Postman auto-set
- **Click Send**

**Troubleshooting Postman:**
- Pastikan di tab "Body" pilih "form-data" bukan "raw"z
- Pastikan semua field type sudah benar (Text untuk string, File untuk image)
- Jangan tambahkan Content-Type header manual
- Jika masih error, coba dengan cURL dulu untuk verify API

---

## ✅ Test Scenarios

### Scenario 1: Create and Manage Category
```
1. GET /api/categories (lihat semua kategori)
2. POST /api/categories (buat kategori baru)
3. GET /api/categories/6 (lihat kategori yang baru dibuat)
4. PUT /api/categories/6 (update kategori)
5. DELETE /api/categories/6 (hapus kategori)
```

### Scenario 2: Create and Manage Product
```
1. GET /api/categories (pilih categoryId)
2. POST /api/products (buat produk dengan image)
3. GET /api/products/21 (lihat produk yang baru dibuat)
4. PUT /api/products/21 (update produk dengan image baru)
5. DELETE /api/products/21 (hapus produk)
```

### Scenario 3: Pagination Testing
```
1. GET /api/products?page=1&limit=5 (halaman 1, 5 item)
2. GET /api/products?page=2&limit=5 (halaman 2, 5 item)
3. GET /api/products?page=1&limit=20 (halaman 1, 20 item)
```

### Scenario 4: Error Handling
```
1. POST /api/categories (tanpa name - expect error)
2. GET /api/categories/999 (ID tidak ada - expect 404)
3. DELETE /api/categories/1 (kategori punya produk - expect error)
4. POST /api/products (tanpa categoryId - expect error)
```

---

## 🔍 Expected Response Examples

### Success Response
```json
{
  "success": true,
  "message": "Categories retrieved successfully",
  "data": [...]
}
```

### Error Response
```json
{
  "success": false,
  "message": "Category not found"
}
```

---

## 📊 Performance Testing Tips

### Test Pagination Performance
```bash
# Get page 1
curl -X GET "http://localhost:3000/api/products?page=1&limit=100"

# Get page 2
curl -X GET "http://localhost:3000/api/products?page=2&limit=100"

# Get page 10
curl -X GET "http://localhost:3000/api/products?page=10&limit=100"
```

### Test Large File Upload
```bash
# Create a test image file
# Then upload it
curl -X POST http://localhost:3000/api/products \
  -F "name=Test Product" \
  -F "price=100000" \
  -F "categoryId=1" \
  -F "image=@large-image.jpg"
```

---

## 🐛 Troubleshooting

### Issue: CORS Error
**Solution:** API sudah configure CORS, pastikan request dari `http://localhost:3000`

### Issue: File Upload Failed
**Solution:** 
- Pastikan file size < 5MB
- Format file: jpeg, jpg, png, gif, webp
- Gunakan form-data, bukan JSON

### Issue: Category Not Found
**Solution:** Pastikan ID kategori ada di database, cek dengan GET /api/categories

### Issue: Cannot Delete Category
**Solution:** Kategori masih memiliki produk, hapus produk terlebih dahulu

### Issue: 404 Not Found
**Solution:** 
- Pastikan URL benar
- Pastikan server running di port 3000
- Cek spelling endpoint

### Issue: Form Data Tidak Terkirim di Postman
**Solution:**
1. Pastikan di tab "Body" pilih "form-data" (bukan "raw" atau "x-www-form-urlencoded")
2. Pastikan field type sudah benar:
   - `name` → Text
   - `description` → Text
   - `price` → Text
   - `stock` → Text
   - `categoryId` → Text
   - `image` → File
3. **JANGAN** set Content-Type header manual, biarkan Postman auto-set
4. Jika masih tidak bekerja, test dengan cURL dulu:
   ```bash
   curl -X POST http://localhost:3000/api/products \
     -F "name=Test" \
     -F "price=100000" \
     -F "categoryId=1"
   ```
5. Jika cURL berhasil tapi Postman tidak, berarti masalah di Postman config

### Issue: "Name, price, and categoryId are required" Error
**Solution:**
- Pastikan menggunakan form-data, bukan raw JSON
- Pastikan field names benar: `name`, `price`, `categoryId`
- Pastikan tidak ada typo di field names
- Test dengan cURL untuk verify API bekerja:
  ```bash
  curl -X POST http://localhost:3000/api/products \
    -F "name=Test Product" \
    -F "price=100000" \
    -F "categoryId=1"
  ```

---

## 📝 Notes

- Semua timestamp dalam format ISO 8601
- Price dalam format Decimal(15,2)
- Image file disimpan di folder `/uploads`
- Pagination default: page=1, limit=10
- Max file size untuk image: 5MB

---

## 🎯 Quick Reference

| Action | Method | Endpoint | Body |
|--------|--------|----------|------|
| Get All Categories | GET | `/api/categories` | - |
| Get Category | GET | `/api/categories/:id` | - |
| Create Category | POST | `/api/categories` | JSON |
| Update Category | PUT | `/api/categories/:id` | JSON |
| Delete Category | DELETE | `/api/categories/:id` | - |
| Get All Products | GET | `/api/products?page=1&limit=10` | - |
| Get Product | GET | `/api/products/:id` | - |
| Create Product | POST | `/api/products` | Form-data |
| Update Product | PUT | `/api/products/:id` | Form-data |
| Delete Product | DELETE | `/api/products/:id` | - |

---

**Happy Testing! 🎉**

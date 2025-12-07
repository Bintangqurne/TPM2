# Postman Setup Guide - TPM2 API

Panduan lengkap untuk setup dan testing API dengan Postman.

---

## 📥 Import Collection

### Cara 1: Import dari File
1. Buka Postman
2. Klik **"Import"** di top-left
3. Pilih **"File"** tab
4. Cari dan pilih file `POSTMAN_COLLECTION.json`
5. Klik **"Import"**
6. Semua requests akan ter-import otomatis

### Cara 2: Import dari Link
1. Buka Postman
2. Klik **"Import"** di top-left
3. Pilih **"Link"** tab
4. Paste URL (jika ada)
5. Klik **"Import"**

---

## 🔧 Setup Postman Environment (Optional)

### Create New Environment
1. Klik **"Environments"** di sidebar kiri
2. Klik **"+"** untuk create new environment
3. Beri nama: `TPM2 Local`
4. Tambahkan variables:

| Variable | Initial Value | Current Value |
|----------|---------------|---------------|
| base_url | http://localhost:3000 | http://localhost:3000 |
| api_url | {{base_url}}/api | {{base_url}}/api |

5. Klik **"Save"**

### Use Environment
1. Di top-right Postman, pilih environment `TPM2 Local`
2. Sekarang bisa gunakan `{{api_url}}` di URL

---

## ✅ Testing dengan Postman

### 1. Test GET Request (Categories)

**Setup:**
- Method: `GET`
- URL: `http://localhost:3000/api/categories`
- Headers: (kosong, auto)
- Body: (tidak ada)

**Steps:**
1. Klik **"Send"**
2. Lihat response di bawah

**Expected Response:**
```json
{
  "success": true,
  "message": "Categories retrieved successfully",
  "data": [...]
}
```

---

### 2. Test POST Request (Create Category)

**Setup:**
- Method: `POST`
- URL: `http://localhost:3000/api/categories`
- Headers: (auto)
- Body: **raw** → **JSON**

**Body Content:**
```json
{
  "name": "Electronics",
  "description": "Electronic devices"
}
```

**Steps:**
1. Paste JSON di body
2. Klik **"Send"**
3. Lihat response

**Expected Response:**
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "id": 6,
    "name": "Electronics",
    ...
  }
}
```

---

### 3. Test Form-Data Request (Create Product) ⭐ IMPORTANT

**Setup:**
- Method: `POST`
- URL: `http://localhost:3000/api/products`
- Headers: (Postman auto-set)
- Body: **form-data** (BUKAN raw!)

**Form-Data Fields:**

| Key | Type | Value |
|-----|------|-------|
| name | Text | Test Product |
| description | Text | Product description |
| price | Text | 100000 |
| stock | Text | 50 |
| categoryId | Text | 1 |
| image | File | (optional - select file) |

**IMPORTANT STEPS:**
1. Klik tab **"Body"**
2. Pilih **"form-data"** (bukan "raw"!)
3. Tambahkan fields sesuai tabel di atas
4. Untuk field `image`, pilih type **"File"** dan select file
5. **JANGAN** set Content-Type header manual
6. Klik **"Send"**

**Expected Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 21,
    "name": "Test Product",
    "price": "100000",
    ...
  }
}
```

---

## 🖼️ Visual Guide - Form-Data Setup

```
┌─ Body Tab ─────────────────────────────────┐
│ ○ form-data  ○ raw  ○ x-www-form-urlencoded│
│                                             │
│ Key          Type    Value                  │
│ ─────────────────────────────────────────  │
│ name         Text    Test Product           │
│ description  Text    Product desc           │
│ price        Text    100000                 │
│ stock        Text    50                     │
│ categoryId   Text    1                      │
│ image        File    [select file]          │
│                                             │
│ [Send Button]                               │
└─────────────────────────────────────────────┘
```

---

## 🚨 Common Mistakes

### ❌ Mistake 1: Menggunakan "raw" untuk form-data
**Wrong:**
```
Body → raw → JSON
```

**Correct:**
```
Body → form-data
```

### ❌ Mistake 2: Set Content-Type header manual
**Wrong:**
```
Headers:
Content-Type: multipart/form-data
```

**Correct:**
```
Biarkan Postman auto-set (jangan tambah manual)
```

### ❌ Mistake 3: Field type salah
**Wrong:**
```
image → Text (value: "image.jpg")
```

**Correct:**
```
image → File (select actual file)
```

### ❌ Mistake 4: Field name typo
**Wrong:**
```
categoryid (lowercase d)
```

**Correct:**
```
categoryId (camelCase)
```

---

## 📋 Testing Checklist

### Categories
- [ ] GET /api/categories
- [ ] GET /api/categories/1
- [ ] POST /api/categories (create)
- [ ] PUT /api/categories/1 (update)
- [ ] DELETE /api/categories/1

### Products
- [ ] GET /api/products
- [ ] GET /api/products/1
- [ ] POST /api/products (without image)
- [ ] POST /api/products (with image)
- [ ] PUT /api/products/1 (update)
- [ ] DELETE /api/products/1

---

## 🔍 Debugging Tips

### Tip 1: Check Request Details
1. Klik **"Code"** di top-right response
2. Lihat exact request yang dikirim
3. Bandingkan dengan expected format

### Tip 2: Check Response Headers
1. Klik tab **"Headers"** di response
2. Lihat Content-Type dan status code
3. Verify response headers sesuai

### Tip 3: Use Pre-request Script
1. Klik tab **"Pre-request Script"**
2. Tambahkan logging:
```javascript
console.log("Request URL:", pm.request.url);
console.log("Request Body:", pm.request.body);
```

### Tip 4: Test dengan cURL
Jika Postman tidak bekerja, test dengan cURL:
```bash
curl -X POST http://localhost:3000/api/products \
  -F "name=Test" \
  -F "price=100000" \
  -F "categoryId=1"
```

Jika cURL berhasil tapi Postman tidak, berarti masalah di Postman config.

---

## 📊 Request/Response Examples

### Example 1: Create Product (No Image)
**Request:**
```
POST http://localhost:3000/api/products
Content-Type: multipart/form-data

Form Data:
- name: Laptop Gaming
- price: 15000000
- categoryId: 1
- stock: 20
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 21,
    "name": "Laptop Gaming",
    "description": null,
    "price": "15000000",
    "stock": 20,
    "image": null,
    "categoryId": 1,
    "category": {
      "id": 1,
      "name": "Electronics"
    },
    "createdAt": "2025-12-07T13:00:00.000Z",
    "updatedAt": "2025-12-07T13:00:00.000Z"
  }
}
```

### Example 2: Create Product (With Image)
**Request:**
```
POST http://localhost:3000/api/products
Content-Type: multipart/form-data

Form Data:
- name: Laptop Gaming
- price: 15000000
- categoryId: 1
- stock: 20
- image: [file: laptop.jpg]
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 21,
    "name": "Laptop Gaming",
    "description": null,
    "price": "15000000",
    "stock": 20,
    "image": "uploads/image-1733598000000-123456789.jpg",
    "categoryId": 1,
    "category": {
      "id": 1,
      "name": "Electronics"
    },
    "createdAt": "2025-12-07T13:00:00.000Z",
    "updatedAt": "2025-12-07T13:00:00.000Z"
  }
}
```

---

## 🎯 Quick Reference

### Form-Data vs Raw
| Aspect | Form-Data | Raw |
|--------|-----------|-----|
| Use Case | File upload, multiple fields | JSON, XML |
| Content-Type | multipart/form-data | application/json |
| Body Format | Key-value pairs | JSON string |
| File Support | ✅ Yes | ❌ No |
| Example | Create product with image | Create category |

### Field Types di Postman
| Type | Use Case | Example |
|------|----------|---------|
| Text | String values | name, description |
| Number | Numeric values | price, stock |
| File | File upload | image |
| Boolean | True/false | (rare) |

---

## 💡 Pro Tips

1. **Save Requests** - Postman auto-save, tapi bisa manual save juga
2. **Use Collections** - Organize requests dalam folders
3. **Use Environments** - Ganti base URL dengan mudah
4. **Use Variables** - Reuse values dengan `{{variable}}`
5. **Test Scripts** - Automate testing dengan scripts

---

## 🔗 Related Documentation

- `API_DOCUMENTATION.md` - Full API reference
- `API_TESTING_GUIDE.md` - Testing guide untuk berbagai tools
- `API_QUICK_REFERENCE.md` - Quick lookup

---

## ❓ FAQ

**Q: Kenapa form-data tidak terkirim?**
A: Pastikan pilih "form-data" bukan "raw" di tab Body

**Q: Kenapa error "Name, price, and categoryId are required"?**
A: Field names tidak sesuai atau menggunakan raw JSON instead of form-data

**Q: Bagaimana cara upload file?**
A: Di form-data, pilih field type "File" dan select file

**Q: Bisa test dengan cURL?**
A: Ya, lihat `API_TESTING_GUIDE.md` untuk cURL examples

**Q: Postman vs cURL, mana lebih baik?**
A: Postman lebih user-friendly, cURL lebih scriptable. Gunakan sesuai kebutuhan

---

**Happy Testing! 🚀**

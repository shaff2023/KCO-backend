# 📘 E-Course API

RESTful API untuk platform **E-Course** berbasis Node.js, Express, dan Sequelize ORM.  
API ini mengelola data course, kategori, user, serta hasil pretest.

---

## 🚀 Fitur Utama
- ✅ CRUD Course (dengan relasi Category & User)
- ✅ Upload gambar menggunakan Multer
- ✅ Pagination dan pencarian data
- ✅ Validasi input
- ✅ Default `createdAt` dan `updatedAt`
- ✅ Database MySQL dengan Sequelize ORM
- ✅ Struktur folder modular (config, models, routes, controllers)
- ✅ Dokumentasi API via file JSON (`docs/api_documentation.json`)

---

## 📁 Struktur Folder
```
ecourse-api/
├── config/
│   └── database.js
├── controllers/
│   ├── courseController.js
│   └── pretestController.js
├── models/
│   ├── Course.js
│   ├── Category.js
│   ├── User.js
│   └── Pretest.js
├── routes/
│   ├── courseRoutes.js
│   └── pretestRoutes.js
├── uploads/
│   └── categories/
├── docs/
│   └── api_documentation.json
├── .env
├── .gitignore
├── package.json
├── README.md
└── server.js
```

---

## ⚙️ Instalasi

### 1️⃣ Clone repository
```bash
git clone https://github.com/username/ecourse-api.git
cd ecourse-api
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Buat file `.env`
```bash
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=ecourse_db
DB_DIALECT=mysql
PORT=5000
```

### 4️⃣ Jalankan migrasi & sync database
```bash
npm run dev
```

> Secara default Sequelize akan membuat tabel otomatis jika belum ada.

---

## 🧠 Contoh Data Course
```json
{
  "success": true,
  "current_page": 1,
  "total_pages": 1,
  "total_data": 1,
  "data": [
    {
      "id": 1,
      "name": "PHP",
      "image": "EihMD9JqlwW54aFI3EJH7BSxKtUwM5DeMZTv89Bk.png",
      "slug": "php",
      "category_id": 1,
      "user_id": 1,
      "certificates_id": null,
      "demo": "https://youtu.be/2MpZwFoBPjQ?si=BHPzESkN-1fzY7Ou",
      "description": "What is Lorem Ipsum?...",
      "discount": 10,
      "price": 200000,
      "created_at": "2025-11-09T07:33:01.000Z",
      "updated_at": "2025-11-09T07:33:01.000Z",
      "Category": {
        "name": "PHP"
      },
      "User": {
        "name": "saeful muminin",
        "email": "saeful2026027@gmail.com"
      }
    }
  ]
}
```

---

## 🧾 Dokumentasi API
Dokumentasi lengkap tersedia di:
```
docs/api_documentation.json
```

Atau kamu bisa import ke Postman langsung:
```
Import → File → api_documentation.json
```

---

## 🧑‍💻 Skrip NPM
| Perintah | Deskripsi |
|-----------|------------|
| `npm run dev` | Menjalankan server dengan nodemon |
| `npm start` | Menjalankan server produksi |

---

## 🧰 Teknologi yang Digunakan
- Node.js
- Express.js
- Sequelize ORM
- MySQL
- Multer
- dotenv

---

## 🧑‍🎓 Developer
**Saeful Mu’minin**  
Full Stack Web Developer  
🌐 [saefulmuminin.my.id](https://saefulmuminin.my.id)  
📧 saeful2026027@gmail.com  
📸 [Instagram](https://www.instagram.com/saefulmu'minin)

---

## 🪪 Lisensi
MIT License © 2025 Saeful Mu’minin

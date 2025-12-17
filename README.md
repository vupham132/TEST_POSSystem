# 🛒 POS System (Point of Sale)

Hệ thống bán hàng đơn giản gồm màn hình bán hàng (POS) và màn hình hiển thị đơn hàng realtime.

## 📋 Mục Lục

- [Tính Năng](#tính-năng)
- [Công Nghệ](#công-nghệ)
- [Cấu Trúc Thư Mục](#cấu-trúc-thư-mục)
- [Cài Đặt](#cài-đặt)
- [Chạy Ứng Dụng](#chạy-ứng-dụng)
- [API Documentation](#api-documentation)
- [Docker](#docker)

---

## ✨ Tính Năng

### Màn Hình Bán Hàng (POS Screen)

- ✅ Hiển thị danh sách sản phẩm với giá
- ✅ Thêm sản phẩm vào giỏ hàng
- ✅ Quản lý số lượng sản phẩm
- ✅ Hiển thị tổng tiền giỏ hàng
- ✅ Nút thanh toán
- ✅ Thông báo thanh toán thành công
- ✅ Clear giỏ hàng sau khi thanh toán

### Màn Hình Realtime (Realtime Orders Screen)

- ✅ Hiển thị danh sách đơn hàng realtime
- ✅ Tự động cập nhật mỗi 2 giây (polling)
- ✅ Hiển thị mã đơn hàng, tổng tiền, thời gian thanh toán
- ✅ Thống kê tổng đơn hàng và doanh thu

---

## 🛠️ Công Nghệ

### Backend

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **CORS** - Cross-Origin Resource Sharing
- **UUID** - Unique ID generation
- **In-Memory Storage** - Dữ liệu lưu trong RAM

### Frontend

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling

---

## 📁 Cấu Trúc Thư Mục

```
pos-system/
├── backend/
│   ├── server.js              # Main entry point
│   ├── package.json           # Dependencies
│   ├── Dockerfile             # Docker configuration
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx           # Entry point
│   │   ├── App.jsx            # Main component
│   │   ├── index.css          # Global styles
│   │   ├── pages/
│   │   │   ├── POS.jsx        # POS Screen
│   │   │   └── Realtime.jsx   # Realtime Orders Screen
│   │   ├── services/
│   │   │   └── api.js         # API calls
│   │   └── styles/
│   │       ├── POS.css
│   │       └── Realtime.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── Dockerfile
│   └── .gitignore
│
├── docker-compose.yml         # Docker Compose configuration
└── README.md
```

---

## 🚀 Cài Đặt

### Yêu Cầu

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0
- **Docker** (tùy chọn)

### Bước 1: Clone Repository

```bash
git clone <repository-url>
cd pos-system
```

### Bước 2: Cài Đặt Backend

```bash
cd backend
npm install
```

### Bước 3: Cài Đặt Frontend

```bash
cd ../frontend
npm install
```

---

## ▶️ Chạy Ứng Dụng

### Cách 1: Chạy Local (Recommended for Development)

#### Terminal 1 - Chạy Backend

```bash
cd backend
npm start
# hoặc dùng nodemon để auto-reload
npm run dev
```

Backend sẽ chạy tại: `http://localhost:5000`

#### Terminal 2 - Chạy Frontend

```bash
cd frontend
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:3000`

### Cách 2: Chạy với Docker Compose

```bash
# Build và chạy cả backend và frontend
docker-compose up --build

# Hoặc chạy ở background
docker-compose up -d --build
```

Frontend: `http://localhost:3000`
Backend: `http://localhost:5000`

### Cách 3: Chạy Docker Individual

#### Backend

```bash
cd backend
docker build -t pos-backend .
docker run -p 5000:5000 pos-backend
```

#### Frontend

```bash
cd frontend
docker build -t pos-frontend .
docker run -p 3000:3000 pos-frontend
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:5000/api
```

### 1. Lấy Danh Sách Sản Phẩm

```http
GET /api/products
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Cà Phê Đen",
      "price": 15000
    }
  ]
}
```

### 2. Tạo Đơn Hàng

```http
POST /api/orders
Content-Type: application/json

{
  "items": [
    {
      "id": "uuid",
      "name": "Cà Phê Đen",
      "price": 15000,
      "quantity": 2
    }
  ]
}
```

**Response:**

```json
{
  "success": true,
  "message": "Thanh toán thành công",
  "data": {
    "id": "uuid",
    "items": [...],
    "totalAmount": 30000,
    "timestamp": "2024-01-01T10:30:00.000Z",
    "status": "completed"
  }
}
```

### 3. Lấy Danh Sách Đơn Hàng

```http
GET /api/orders
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "items": [...],
      "totalAmount": 30000,
      "timestamp": "2024-01-01T10:30:00.000Z",
      "status": "completed"
    }
  ]
}
```

---

## 🐳 Docker

### Build Images

```bash
# Build backend
docker build -t pos-backend ./backend

# Build frontend
docker build -t pos-frontend ./frontend
```

### Run with Docker Compose

```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Environment Variables

Tạo file `.env` trong thư mục backend (nếu cần):

```
NODE_ENV=production
PORT=5000
```

---

## 📝 Seed Data

Backend đã có sẵn seed data cho các sản phẩm:

- Cà Phê Đen - 15,000 đ
- Cà Phê Sữa - 18,000 đ
- Trà Đen - 12,000 đ
- Trà Sữa - 20,000 đ
- Nước Cam - 15,000 đ
- Nước Dâu - 18,000 đ
- Bánh Mì - 25,000 đ
- Bánh Croissant - 30,000 đ

---

## 🔄 Realtime Updates

Màn hình Realtime Orders tự động cập nhật danh sách đơn hàng mỗi 2 giây bằng polling mechanism.

Để thay đổi interval, sửa trong file `frontend/src/pages/Realtime.jsx`:

```javascript
const interval = setInterval(fetchOrders, 2000); // 2000ms = 2 giây
```

---

## 🎨 Giao Diện

### POS Screen

- Danh sách sản phẩm ở bên trái
- Giỏ hàng ở bên phải
- Hiển thị tổng tiền
- Nút thanh toán

### Realtime Screen

- Bảng hiển thị danh sách đơn hàng
- Cập nhật realtime
- Thống kê doanh thu

---

## [object Object]eshooting

### Frontend không kết nối được Backend

1. Kiểm tra Backend đang chạy: `http://localhost:5000/api/health`
2. Kiểm tra CORS settings trong `backend/server.js`
3. Kiểm tra proxy settings trong `frontend/vite.config.js`

### Port đã được sử dụng

```bash
# Thay đổi port trong vite.config.js (frontend)
# Thay đổi PORT environment variable (backend)
```

### Docker không build được

```bash
# Clear Docker cache
docker system prune -a

# Build lại
docker-compose up --build
```

---

## 📄 License

MIT License

---

## 👨[object Object]

POS System - Simple Point of Sale System

---

## 📞 Support

Nếu gặp vấn đề, vui lòng tạo issue trên GitHub.

---

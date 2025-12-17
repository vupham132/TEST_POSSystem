const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ==================== DATA STORAGE (In-Memory) ====================
let products = [
  { id: uuidv4(), name: "Cà Phê Đen", price: 15000 },
  { id: uuidv4(), name: "Cà Phê Sữa", price: 18000 },
  { id: uuidv4(), name: "Trà Đen", price: 12000 },
  { id: uuidv4(), name: "Trà Sữa", price: 20000 },
  { id: uuidv4(), name: "Nước Cam", price: 15000 },
  { id: uuidv4(), name: "Nước Dâu", price: 18000 },
  { id: uuidv4(), name: "Bánh Mì", price: 25000 },
  { id: uuidv4(), name: "Bánh Croissant", price: 30000 },
];

let orders = [];

// ==================== ROUTES ====================

// 1. GET /products - Lấy danh sách sản phẩm
app.get("/api/products", (req, res) => {
  try {
    res.json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// 2. POST /orders - Tạo đơn hàng mới
app.post("/api/orders", (req, res) => {
  try {
    const { items } = req.body;

    // Validate input
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Items không hợp lệ",
      });
    }

    // Tính tổng tiền
    let totalAmount = 0;
    items.forEach((item) => {
      totalAmount += item.price * item.quantity;
    });

    // Tạo đơn hàng mới
    const newOrder = {
      id: uuidv4(),
      items: items,
      totalAmount: totalAmount,
      timestamp: new Date().toISOString(),
      status: "completed",
    };

    orders.push(newOrder);

    // Broadcast to all connected clients (nếu dùng WebSocket)
    // Ở đây ta sử dụng polling, nên không cần broadcast

    res.status(201).json({
      success: true,
      message: "Thanh toán thành công",
      data: newOrder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// 3. GET /orders - Lấy danh sách đơn hàng
app.get("/api/orders", (req, res) => {
  try {
    // Sắp xếp theo thời gian mới nhất trước
    const sortedOrders = orders.sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );

    res.json({
      success: true,
      data: sortedOrders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is running" });
});

// ==================== ERROR HANDLING ====================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📝 API Documentation:`);
  console.log(`   GET  http://localhost:${PORT}/api/products`);
  console.log(`   POST http://localhost:${PORT}/api/orders`);
  console.log(`   GET  http://localhost:${PORT}/api/orders`);
});

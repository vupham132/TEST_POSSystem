import React, { useState, useEffect } from "react";
import { getProducts, createOrder } from "../services/api";
import "../styles/POS.css";

// Media mapping cho sản phẩm (ảnh Unsplash + emoji fallback)
const PRODUCT_MEDIA = {
  "Cà Phê Đen": {
    img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=600&q=60",
  },
  "Cà Phê Sữa": {
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=60",
  },
  "Trà Đen": {
    img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=60",
  },
  "Trà Sữa": {
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31b?auto=format&fit=crop&w=600&q=60",
  },
  "Nước Cam": {
    img: "https://images.unsplash.com/photo-1542444459-db63c4b6d127?auto=format&fit=crop&w=600&q=60",
  },
  "Nước Dâu": {
    img: "https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=600&q=60",
  },
  "Bánh Mì": {
    img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=60",
  },
  "Bánh Croissant": {
    img: "https://images.unsplash.com/photo-1562004760-aceed9a741d9?auto=format&fit=crop&w=600&q=60",
  },
};

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=60";

const getProductMedia = (name) => {
  return PRODUCT_MEDIA[name] || { img: DEFAULT_IMG };
};

export default function POS() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await getProducts();
      if (response.success) {
        setProducts(response.data);
      }
    } catch (err) {
      setError("Lỗi khi tải danh sách sản phẩm");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Add product to cart
  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  // Update quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  // Calculate total
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  // Checkout
  const handleCheckout = async () => {
    if (cart.length === 0) {
      setMessage({ type: "error", text: "Giỏ hàng trống" });
      return;
    }

    try {
      setIsCheckingOut(true);
      const response = await createOrder(cart);

      if (response.success) {
        // Hiển thị modal thành công ở giữa màn hình
        setCart([]);
        setMessage(null);
        setShowSuccessModal(true);
        setTimeout(() => setShowSuccessModal(false), 2500);
      } else {
        setMessage({
          type: "error",
          text: response.message || "Thanh toán thất bại",
        });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Lỗi khi thanh toán" });
      console.error(err);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const total = calculateTotal();

  return (
    <div className="pos-container">
      {/* Message Alert */}
      {message && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}

      {/* Error Alert */}
      {error && <div className="alert alert-error">{error}</div>}

      {/* Success Modal */}
      {showSuccessModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-icon success">✓</div>
            <h3 className="modal-title">Thanh toán thành công!</h3>
            <p className="modal-text">
              Đơn hàng của bạn đã được tạo thành công.
            </p>
            <button
              className="btn btn-success"
              onClick={() => setShowSuccessModal(false)}
              style={{ width: "100%", marginTop: 12 }}
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      <div className="pos-layout">
        {/* Products Section */}
        <div className="pos-products">
          <div className="card">
            <div className="card-header">📦 Danh Sách Sản Phẩm</div>

            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
                Đang tải sản phẩm...
              </div>
            ) : (
              <div className="grid grid-3">
                {products.map((product) => {
                  const media = getProductMedia(product.name);
                  return (
                    <div key={product.id} className="product-card">
                      <div className="product-thumb">
                        {product.image || media?.img ? (
                          <img
                            src={product.image || media.img}
                            alt={product.name}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = DEFAULT_IMG;
                            }}
                          />
                        ) : (
                          <span className="thumb-emoji">🍹</span>
                        )}
                      </div>
                      <div className="product-name">{product.name}</div>
                      <div className="product-price">
                        {product.price.toLocaleString("vi-VN")} đ
                      </div>
                      <button
                        className="btn btn-primary"
                        onClick={() => addToCart(product)}
                        style={{ width: "100%" }}
                      >
                        Thêm vào giỏ
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Cart Section */}
        <div className="pos-cart">
          <div className="card">
            <div className="card-header">🛒 Giỏ Hàng</div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Giỏ hàng trống</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-info">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-price">
                          {item.price.toLocaleString("vi-VN")} đ
                        </div>
                      </div>

                      <div className="cart-item-quantity">
                        <button
                          className="qty-btn"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          −
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              item.id,
                              parseInt(e.target.value) || 1
                            )
                          }
                          min="1"
                        />
                        <button
                          className="qty-btn"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-total">
                        {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                      </div>

                      <button
                        className="btn btn-danger"
                        onClick={() => removeFromCart(item.id)}
                        style={{ padding: "5px 10px", fontSize: "12px" }}
                      >
                        Xóa
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Tổng tiền:</span>
                    <span className="total-amount">
                      {total.toLocaleString("vi-VN")} đ
                    </span>
                  </div>
                </div>

                <button
                  className="btn btn-success"
                  onClick={handleCheckout}
                  disabled={isCheckingOut || cart.length === 0}
                  style={{ width: "100%", padding: "15px", fontSize: "16px" }}
                >
                  {isCheckingOut ? "Đang xử lý..." : "💳 Thanh Toán"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react'
import { getOrders } from '../services/api'
import '../styles/Realtime.css'

export default function Realtime() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)

  // Fetch orders on mount and set up polling
  useEffect(() => {
    fetchOrders()

    // Poll for new orders every 2 seconds
    const interval = setInterval(fetchOrders, 2000)

    return () => clearInterval(interval)
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await getOrders()
      if (response.success) {
        setOrders(response.data)
        setLastUpdate(new Date())
      }
    } catch (err) {
      setError('Lỗi khi tải danh sách đơn hàng')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString('vi-VN')
  }

  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN')
  }

  return (
    <div className="realtime-container">
      {/* Error Alert */}
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <div className="card">
        <div className="card-header">
          📊 Danh Sách Đơn Hàng Realtime
          {lastUpdate && (
            <span className="last-update">
              Cập nhật lần cuối: {lastUpdate.toLocaleTimeString('vi-VN')}
            </span>
          )}
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            Đang tải đơn hàng...
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <p>Chưa có đơn hàng nào</p>
          </div>
        ) : (
          <div className="orders-table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Mã Đơn Hàng</th>
                  <th>Sản Phẩm</th>
                  <th>Số Lượng</th>
                  <th>Tổng Tiền</th>
                  <th>Thời Gian Thanh Toán</th>
                  <th>Trạng Thái</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <span className="order-id">{order.id.substring(0, 8)}</span>
                    </td>
                    <td>
                      <div className="order-items">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="order-item">
                            {item.name}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td>
                      {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                    </td>
                    <td>
                      <span className="order-total">
                        {formatPrice(order.totalAmount)} đ
                      </span>
                    </td>
                    <td>
                      {formatTime(order.timestamp)}
                    </td>
                    <td>
                      <span className="status-badge status-completed">
                        {order.status === 'completed' ? '✓ Hoàn Thành' : order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="realtime-info">
          <p>[object Object]ự động cập nhật mỗi 2 giây</p>
          <p>📈 Tổng đơn hàng: <strong>{orders.length}</strong></p>
          {orders.length > 0 && (
            <p>💰 Tổng doanh thu: <strong>{formatPrice(orders.reduce((sum, order) => sum + order.totalAmount, 0))} đ</strong></p>
          )}
        </div>
      </div>
    </div>
  )
}


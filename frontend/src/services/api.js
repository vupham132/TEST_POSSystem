import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

// ==================== PRODUCTS ====================
export const getProducts = async () => {
  try {
    const response = await api.get('/products')
    return response.data
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

// ==================== ORDERS ====================
export const createOrder = async (items) => {
  try {
    const response = await api.post('/orders', { items })
    return response.data
  } catch (error) {
    console.error('Error creating order:', error)
    throw error
  }
}

export const getOrders = async () => {
  try {
    const response = await api.get('/orders')
    return response.data
  } catch (error) {
    console.error('Error fetching orders:', error)
    throw error
  }
}

export default api


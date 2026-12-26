const ORDERS_KEY = 'pq_orders'
const USER_KEY = 'pq_user'

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

const write = (key, val) => {
  localStorage.setItem(key, JSON.stringify(val))
}

/**
 * Suggested order shape:
 * {
 *   id: 'TRX-XXXXXXXXX',
 *   productId, productName, variantId, variantLabel, qty,
 *   subtotal, discount, total, // VND numbers
 *   coupon, // string | null
 *   method: 'qr' | 'crypto',
 *   network, // 'TRC20' | 'BEP20' | 'ERC20' | null
 *   contact, // Telegram handle or email
 *   status: 'pending' | 'paid' | 'completed' | 'cancelled',
 *   createdAt: ISO string
 * }
 */
export const getOrders = () => read(ORDERS_KEY, [])

export const saveOrder = (order) => {
  const full = {
    ...order,
    id: order.id || genTrxId(),
    status: order.status || 'pending',
    createdAt: order.createdAt || new Date().toISOString(),
  }
  write(ORDERS_KEY, [full, ...getOrders()])
  return full
}

export const updateOrderStatus = (id, status) => {
  const orders = getOrders().map((o) => (o.id === id ? { ...o, status } : o))
  write(ORDERS_KEY, orders)
  return orders
}

export const getUser = () => read(USER_KEY, null)
export const setUser = (user) => write(USER_KEY, user)
export const logout = () => localStorage.removeItem(USER_KEY)

export const getTodayCount = () => {
  const today = new Date().toDateString()
  return getOrders().filter((o) => o?.createdAt && new Date(o.createdAt).toDateString() === today).length
}

export const genTrxId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let s = ''
  for (let i = 0; i < 9; i++) {
    s += chars[Math.floor(Math.random() * chars.length)]
  }
  return 'TRX-' + s
}

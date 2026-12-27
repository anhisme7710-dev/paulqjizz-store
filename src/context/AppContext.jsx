import { createContext, useCallback, useContext, useState } from 'react'
import * as store from '../lib/store.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUserState] = useState(() => store.getUser())
  const [productsModal, setProductsModal] = useState(null) // null | { activeTab: string }
  const [checkout, setCheckout] = useState(null) // null | { product, variantId, qty }
  const [loginOpen, setLoginOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)
  const [orders, setOrders] = useState(() => store.getOrders())
  const [todayCount, setTodayCount] = useState(() => store.getTodayCount())

  const login = useCallback((u) => {
    store.setUser(u)
    setUserState(u)
  }, [])
  const logout = useCallback(() => {
    store.logout()
    setUserState(null)
  }, [])

  const openProductsModal = useCallback((tab = 'all') => {
    setProductsModal({ activeTab: tab })
  }, [])
  const closeProductsModal = useCallback(() => setProductsModal(null), [])

  const openCheckout = useCallback((product, variantId, qty = 1) => {
    setCheckout({ product, variantId: variantId ?? product.variants[0].id, qty })
  }, [])
  const closeCheckout = useCallback(() => setCheckout(null), [])

  const refreshOrders = useCallback(() => {
    setOrders(store.getOrders())
    setTodayCount(store.getTodayCount())
  }, [])

  const value = {
    user, login, logout,
    productsModal, openProductsModal, closeProductsModal,
    checkout, openCheckout, closeCheckout,
    loginOpen, setLoginOpen,
    adminOpen, setAdminOpen,
    orders, refreshOrders, todayCount,
  }
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}

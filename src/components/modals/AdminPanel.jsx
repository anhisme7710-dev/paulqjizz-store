import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Bot,
  CircleCheck,
  Clock,
  Eye,
  EyeOff,
  FileImage,
  Lock,
  Package,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { ADMIN_PASSWORD, BRAND } from '../../data/config.js'
import { formatUSD, formatVND } from '../../data/products.js'
import { t } from '../../i18n/vi.js'
import { updateOrderStatus } from '../../lib/store.js'
import {
  formatOrderDate,
  getOrderVndTotal,
  useBodyScrollLock,
  useEscapeKey,
} from './modalUtils.js'

const STATUS_STYLES = {
  pending: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  paid: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  cancelled: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
}

export default function AdminPanel() {
  const { adminOpen, setAdminOpen, orders, refreshOrders } = useApp()

  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [lightboxOrder, setLightboxOrder] = useState(null)

  const handleClose = useCallback(() => {
    setLightboxOrder(null)
    setAuthenticated(false)
    setPassword('')
    setShowPassword(false)
    setAuthError('')
    setStatusFilter('all')
    setAdminOpen(false)
  }, [setAdminOpen])

  const handleEscape = useCallback(() => {
    if (lightboxOrder) {
      setLightboxOrder(null)
    } else {
      handleClose()
    }
  }, [handleClose, lightboxOrder])

  useEffect(() => {
    if (adminOpen) {
      refreshOrders()
    } else {
      setLightboxOrder(null)
      setAuthenticated(false)
      setPassword('')
      setShowPassword(false)
      setAuthError('')
      setStatusFilter('all')
    }
  }, [adminOpen, refreshOrders])

  useBodyScrollLock(adminOpen)
  useEscapeKey(adminOpen, handleEscape)

  const stats = useMemo(() => {
    const total = orders.length
    const pending = orders.filter((o) => o.status === 'pending').length
    const completed = orders.filter((o) => o.status === 'completed').length
    const revenueVnd = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + getOrderVndTotal(o), 0)
    return { total, pending, completed, revenueVnd }
  }, [orders])

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'all') return orders
    return orders.filter((o) => o.status === statusFilter)
  }, [orders, statusFilter])

  if (!adminOpen) return null

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
      setPassword('')
      setAuthError('')
      refreshOrders()
    } else {
      setAuthError('Mật khẩu không đúng. Vui lòng kiểm tra lại.')
    }
  }

  const handleMarkCompleted = (orderId) => {
    updateOrderStatus(orderId, 'completed')
    refreshOrders()
  }

  const filterTabs = [
    { key: 'all', label: 'Tất cả', count: stats.total },
    { key: 'pending', label: 'Chờ xử lý', count: stats.pending },
    { key: 'completed', label: 'Hoàn tất', count: stats.completed },
  ]

  return (
    <div
      className="fixed inset-0 z-[55] bg-[#0c0e1a] text-white overflow-y-auto overflow-x-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
    >
      {!authenticated ? (
        /* Password Screen */
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#15182b] border border-white/10 rounded-3xl p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Đóng"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-400 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-7 h-7" />
              </div>
              <h2 id="admin-panel-title" className="text-2xl font-bold text-white">
                {t.admin.title}
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Nhập mật khẩu quản trị viên {BRAND.name} để tiếp tục
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-medium text-slate-300"
                >
                  {t.admin.password}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoFocus
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (authError) setAuthError('')
                    }}
                    placeholder="Nhập mật khẩu quản trị"
                    className={`w-full pl-10 pr-11 py-3 rounded-2xl bg-[#0c0e1a] border text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                      authError
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-white/15 focus:border-purple-500 focus:ring-purple-500/30'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {authError && (
                  <p className="text-xs text-rose-400 flex items-center gap-1.5" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {authError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm shadow-lg shadow-purple-600/25 transition-colors"
              >
                Đăng nhập quản trị
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* Admin Dashboard */
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-20 bg-[#0c0e1a]/90 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 id="admin-panel-title" className="text-base sm:text-lg font-bold truncate">
                      {BRAND.name} Admin
                    </h2>
                    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      <ShieldCheck className="w-3 h-3" />
                      Đã xác thực
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Đóng bảng quản trị"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-medium text-white transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
                <span>Đóng</span>
              </button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-[#15182b] border border-white/10 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-slate-400 text-xs sm:text-sm mb-2">
                  <span>Tổng đơn</span>
                  <Package className="w-4 h-4 text-purple-400 shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {stats.total}
                </div>
              </div>

              <div className="rounded-2xl bg-[#15182b] border border-white/10 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-slate-400 text-xs sm:text-sm mb-2">
                  <span>Chờ xử lý</span>
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                  {stats.pending}
                </div>
              </div>

              <div className="rounded-2xl bg-[#15182b] border border-white/10 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-slate-400 text-xs sm:text-sm mb-2">
                  <span>Hoàn tất</span>
                  <CircleCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 tabular-nums">
                  {stats.completed}
                </div>
              </div>

              <div className="rounded-2xl bg-[#15182b] border border-white/10 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-slate-400 text-xs sm:text-sm mb-2">
                  <span>Doanh thu (VND)</span>
                  <TrendingUp className="w-4 h-4 text-sky-400 shrink-0" />
                </div>
                <div className="text-lg sm:text-2xl font-bold text-sky-400 tabular-nums break-words">
                  {formatVND(stats.revenueVnd)}
                </div>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-white">Danh sách đơn hàng</h3>
              <div className="flex flex-wrap items-center gap-2">
                {filterTabs.map((tab) => {
                  const active = statusFilter === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setStatusFilter(tab.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${
                        active
                          ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
                          : 'bg-[#15182b] text-slate-300 border border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[11px] tabular-nums ${
                          active ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Orders Table or Empty State */}
            {filteredOrders.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#15182b] py-16 px-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-slate-400 flex items-center justify-center mx-auto">
                  <Package className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-semibold text-white">
                  {orders.length === 0 ? t.admin.empty : 'Không có đơn hàng phù hợp'}
                </h4>
                <p className="text-sm text-slate-400 max-w-sm mx-auto">
                  {orders.length === 0
                    ? 'Khi khách hàng đặt mua và tải lên biên lai, đơn hàng sẽ hiển thị ngay tại đây.'
                    : 'Không tìm thấy đơn hàng nào khớp với trạng thái đang lọc.'}
                </p>
                {statusFilter !== 'all' && orders.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setStatusFilter('all')}
                    className="inline-flex items-center px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-medium text-white transition-colors"
                  >
                    Xem tất cả đơn hàng
                  </button>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#15182b] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[820px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-4 font-semibold">Mã đơn</th>
                        <th className="py-3.5 px-4 font-semibold">Sản phẩm</th>
                        <th className="py-3.5 px-4 font-semibold text-center">Số lượng</th>
                        <th className="py-3.5 px-4 font-semibold">Liên hệ</th>
                        <th className="py-3.5 px-4 font-semibold">Thanh toán</th>
                        <th className="py-3.5 px-4 font-semibold">Trạng thái</th>
                        <th className="py-3.5 px-4 font-semibold text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {filteredOrders.map((order) => {
                        const statusKey = order.status || 'pending'
                        const statusLabel = t.admin.status[statusKey] || statusKey
                        const statusBadgeClass =
                          STATUS_STYLES[statusKey] ||
                          'bg-slate-500/15 text-slate-300 border-slate-500/30'
                        const isCrypto = order.method === 'crypto' || order.currency === 'USD'
                        const vndEquivalent = getOrderVndTotal(order)

                        return (
                          <tr
                            key={order.id}
                            className="hover:bg-white/[0.02] transition-colors align-middle"
                          >
                            {/* Mã đơn */}
                            <td className="py-4 px-4 whitespace-nowrap">
                              <div className="font-mono text-xs sm:text-sm font-bold text-purple-300">
                                {order.id}
                              </div>
                              {order.createdAt && (
                                <div className="text-[11px] text-slate-500 mt-0.5">
                                  {formatOrderDate(order.createdAt)}
                                </div>
                              )}
                            </td>

                            {/* Sản phẩm (+variant) */}
                            <td className="py-4 px-4">
                              <div className="font-semibold text-white">{order.productName}</div>
                              {order.variantLabel && (
                                <span className="inline-block mt-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/10 text-slate-300">
                                  {order.variantLabel}
                                </span>
                              )}
                            </td>

                            {/* Số lượng */}
                            <td className="py-4 px-4 text-center font-semibold text-white tabular-nums">
                              {order.qty}
                            </td>

                            {/* Liên hệ */}
                            <td className="py-4 px-4 max-w-[180px]">
                              <div className="text-slate-200 break-all">{order.contact}</div>
                              {order.user?.username && (
                                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                                  TK: {order.user.username}
                                </div>
                              )}
                            </td>

                            {/* Thanh toán */}
                            <td className="py-4 px-4 whitespace-nowrap">
                              <div className="font-semibold text-white tabular-nums">
                                {isCrypto
                                  ? `${formatUSD(order.total)} USDT`
                                  : formatVND(order.total)}
                              </div>
                              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                                <span
                                  className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                    isCrypto
                                      ? 'bg-[#f59e0b]/20 text-[#fbbf24]'
                                      : 'bg-[#1ea1f1]/20 text-[#38bdf8]'
                                  }`}
                                >
                                  {isCrypto
                                    ? `USDT ${order.network || 'BEP20'}`
                                    : 'QR / Bank'}
                                </span>
                                {isCrypto && (
                                  <span className="text-[11px] text-slate-400 tabular-nums">
                                    ≈ {formatVND(vndEquivalent)}
                                  </span>
                                )}
                                {order.coupon && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/15 text-emerald-300">
                                    {order.coupon}
                                  </span>
                                )}
                              </div>
                            </td>

                            {/* Trạng thái badge */}
                            <td className="py-4 px-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${statusBadgeClass}`}
                              >
                                {statusLabel}
                              </span>
                            </td>

                            {/* Actions */}
                            <td className="py-4 px-4 whitespace-nowrap text-right">
                              <div className="inline-flex items-center justify-end gap-2">
                                {order.receipt ? (
                                  <button
                                    type="button"
                                    onClick={() => setLightboxOrder(order)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
                                  >
                                    <FileImage className="w-3.5 h-3.5 text-sky-400" />
                                    Xem biên lai
                                  </button>
                                ) : (
                                  <span className="text-xs text-slate-500 px-2">Không có ảnh</span>
                                )}

                                {statusKey !== 'completed' ? (
                                  <button
                                    type="button"
                                    onClick={() => handleMarkCompleted(order.id)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors"
                                  >
                                    <CircleCheck className="w-3.5 h-3.5" />
                                    Xác nhận hoàn tất
                                  </button>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-emerald-400">
                                    <CircleCheck className="w-3.5 h-3.5" />
                                    Đã hoàn tất
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </main>
        </div>
      )}

      {/* Receipt Lightbox */}
      {lightboxOrder && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Biên lai đơn hàng ${lightboxOrder.id}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOrder(null)
          }}
        >
          <div className="w-full max-w-2xl bg-[#15182b] border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono text-sm font-bold text-purple-300">
                  {lightboxOrder.id}
                </div>
                <div className="text-xs text-slate-400 truncate">
                  {lightboxOrder.productName} • {lightboxOrder.variantLabel} •{' '}
                  {lightboxOrder.contact}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOrder(null)}
                aria-label="Đóng xem biên lai"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-black/40 flex items-center justify-center">
              <img
                src={lightboxOrder.receipt}
                alt={`Biên lai đơn hàng ${lightboxOrder.id}`}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

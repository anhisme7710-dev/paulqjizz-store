import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CircleCheck,
  Coins,
  Copy,
  Minus,
  Plus,
  QrCode,
  Send,
  ShoppingCart,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import {
  COUPONS,
  DEFAULT_WALLET,
  QR_IMAGE,
  QR_PAYLOAD,
  WALLETS,
} from '../../data/config.js'
import {
  formatCNY,
  formatUSD,
  formatVND,
  getVariant,
  toCNY,
  toUSD,
} from '../../data/products.js'
import { genTrxId, saveOrder } from '../../lib/store.js'
import {
  buildTelegramConfirmUrl,
  compressReceiptImage,
  copyText,
  useBodyScrollLock,
  useEscapeKey,
} from './modalUtils.js'

export default function CheckoutModal() {
  const { checkout, closeCheckout, refreshOrders, user } = useApp()
  const isOpen = checkout != null

  const [entered, setEntered] = useState(false)
  const [step, setStep] = useState(1)
  const [variantId, setVariantId] = useState('')
  const [qty, setQty] = useState(1)
  const [method, setMethod] = useState('qr') // 'qr' | 'crypto'
  const [network, setNetwork] = useState(DEFAULT_WALLET)

  const [useCoupon, setUseCoupon] = useState(false)
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null) // { code, rate } | null
  const [couponError, setCouponError] = useState('')

  const [contact, setContact] = useState('')
  const [receipt, setReceipt] = useState(null) // compressed JPEG dataURL
  const [receiptName, setReceiptName] = useState('')
  const [receiptProcessing, setReceiptProcessing] = useState(false)
  const [errors, setErrors] = useState({})

  const [copiedWallet, setCopiedWallet] = useState(false)
  const [copiedTrx, setCopiedTrx] = useState(false)
  const [completedOrder, setCompletedOrder] = useState(null)

  const fileInputRef = useRef(null)
  const modalRef = useRef(null)
  const copyTimerRef = useRef(null)
  const trxCopyTimerRef = useRef(null)

  const resetState = useCallback((nextCheckout = null) => {
    setStep(1)
    setVariantId(nextCheckout?.variantId ?? nextCheckout?.product?.variants?.[0]?.id ?? '')
    setQty(Math.max(1, Number(nextCheckout?.qty) || 1))
    setMethod('qr')
    setNetwork(DEFAULT_WALLET)
    setUseCoupon(false)
    setCouponInput('')
    setAppliedCoupon(null)
    setCouponError('')
    setContact('')
    setReceipt(null)
    setReceiptName('')
    setReceiptProcessing(false)
    setErrors({})
    setCopiedWallet(false)
    setCopiedTrx(false)
    setCompletedOrder(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    if (modalRef.current) {
      modalRef.current.scrollTop = 0
    }
  }, [])

  // Initialize state whenever a checkout opens, reset when closed
  useEffect(() => {
    if (checkout) {
      resetState(checkout)
      const raf = requestAnimationFrame(() => setEntered(true))
      return () => cancelAnimationFrame(raf)
    }
    setEntered(false)
    resetState(null)
    return undefined
  }, [checkout, resetState])

  useEffect(() => {
    if (step === 2 && modalRef.current) {
      modalRef.current.scrollTop = 0
    }
  }, [step])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      if (trxCopyTimerRef.current) clearTimeout(trxCopyTimerRef.current)
    }
  }, [])

  const handleClose = useCallback(() => {
    resetState(null)
    closeCheckout()
  }, [closeCheckout, resetState])

  useBodyScrollLock(isOpen)
  useEscapeKey(isOpen, handleClose)

  const product = checkout?.product
  const activeVariant = useMemo(
    () => (product ? getVariant(product, variantId) : null),
    [product, variantId],
  )
  const selectedWallet = useMemo(
    () => WALLETS.find((w) => w.network === network) || WALLETS[0],
    [network],
  )

  if (!isOpen || !product || !activeVariant) return null

  const isCrypto = method === 'crypto'
  const unitPriceVND = activeVariant.price
  const subtotalVND = unitPriceVND * qty
  const discountVND = appliedCoupon ? Math.round(subtotalVND * appliedCoupon.rate) : 0
  const finalTotalVND = Math.max(0, subtotalVND - discountVND)

  const unitPriceUSD = toUSD(unitPriceVND)
  const subtotalUSD = toUSD(subtotalVND)
  const discountUSD = toUSD(discountVND)
  const finalTotalUSD = toUSD(finalTotalVND)

  // Theme tokens switching with transition-colors duration-500
  const themeBg = isCrypto ? 'bg-[#f59e0b]' : 'bg-[#1ea1f1]'
  const themeBgHover = isCrypto
    ? 'bg-[#f59e0b] hover:bg-[#d97706]'
    : 'bg-[#1ea1f1] hover:bg-[#1990da]'
  const themeText = isCrypto ? 'text-[#f59e0b]' : 'text-[#1ea1f1]'
  const themeSoftBg = isCrypto ? 'bg-[#f59e0b]/10' : 'bg-[#1ea1f1]/10'
  const themeUploadBorder = errors.receipt
    ? 'border-rose-400 bg-rose-50/50'
    : isCrypto
      ? 'border-[#f59e0b] bg-[#f59e0b]/5 hover:bg-[#f59e0b]/10'
      : 'border-[#1ea1f1] bg-[#1ea1f1]/5 hover:bg-[#1ea1f1]/10'
  const themeShadow = isCrypto
    ? 'shadow-[#f59e0b]/30'
    : 'shadow-[#1ea1f1]/30'

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    if (!code) {
      setCouponError('Vui lòng nhập mã giảm giá.')
      setAppliedCoupon(null)
      return
    }
    const rate = COUPONS[code]
    if (!rate) {
      setCouponError('Mã giảm giá không hợp lệ hoặc đã hết hạn.')
      setAppliedCoupon(null)
      return
    }
    setAppliedCoupon({ code, rate })
    setCouponError('')
  }

  const handleToggleCoupon = (checked) => {
    setUseCoupon(checked)
    if (!checked) {
      setCouponInput('')
      setAppliedCoupon(null)
      setCouponError('')
    }
  }

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setReceiptProcessing(true)
    setErrors((prev) => ({ ...prev, receipt: undefined }))
    try {
      const dataUrl = await compressReceiptImage(file, 800, 0.8)
      setReceipt(dataUrl)
      setReceiptName(file.name)
    } catch (err) {
      setReceipt(null)
      setReceiptName('')
      setErrors((prev) => ({
        ...prev,
        receipt: err?.message || 'Không thể xử lý ảnh biên lai. Vui lòng chọn JPG hoặc PNG.',
      }))
    } finally {
      setReceiptProcessing(false)
    }
  }

  const handleRemoveReceipt = () => {
    setReceipt(null)
    setReceiptName('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleCopyWallet = async () => {
    const ok = await copyText(selectedWallet.address)
    if (ok) {
      setCopiedWallet(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedWallet(false), 2000)
    }
  }

  const handleCopyTrx = async () => {
    if (!completedOrder?.id) return
    const ok = await copyText(completedOrder.id)
    if (ok) {
      setCopiedTrx(true)
      if (trxCopyTimerRef.current) clearTimeout(trxCopyTimerRef.current)
      trxCopyTimerRef.current = setTimeout(() => setCopiedTrx(false), 2000)
    }
  }

  const handleConfirm = (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!contact.trim()) {
      nextErrors.contact = 'Vui lòng nhập thông tin liên hệ (SĐT, Email hoặc Telegram).'
    }
    if (!receipt) {
      nextErrors.receipt = 'Vui lòng tải lên ảnh biên lai thanh toán.'
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const orderPayload = {
      id: genTrxId(),
      productId: product.id,
      productName: product.name,
      variantId: activeVariant.id,
      variantLabel: activeVariant.label,
      qty,
      method,
      network: isCrypto ? selectedWallet.network : null,
      subtotal: subtotalVND,
      discount: discountVND,
      total: isCrypto ? finalTotalUSD : finalTotalVND,
      totalVnd: finalTotalVND,
      currency: isCrypto ? 'USD' : 'VND',
      coupon: appliedCoupon ? appliedCoupon.code : null,
      contact: contact.trim(),
      receipt,
      status: 'pending',
      createdAt: new Date().toISOString(),
      user: user ? { username: user.username, email: user.email } : null,
    }

    let saved
    try {
      saved = saveOrder(orderPayload)
    } catch {
      // Fallback if localStorage quota is tight with many receipts
      saved = saveOrder({ ...orderPayload, receipt: null })
    }
    refreshOrders()
    setCompletedOrder(saved)
    setStep(2)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div
        ref={modalRef}
        className={`w-full max-w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto overflow-x-hidden transform transition-all duration-300 ease-out ${
          entered
            ? 'translate-y-0 sm:scale-100 opacity-100'
            : 'translate-y-full sm:translate-y-4 sm:scale-95 opacity-0'
        }`}
      >
        {step === 1 ? (
          <form onSubmit={handleConfirm} noValidate>
            {/* Colored Header Banner */}
            <div
              className={`${themeBg} transition-colors duration-500 px-5 pt-4 pb-16 text-white relative`}
            >
              {/* Mobile drag indicator */}
              <div className="w-10 h-1 rounded-full bg-white/40 mx-auto mb-3 sm:hidden" />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <ShoppingCart className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="checkout-modal-title"
                      className="text-lg font-bold leading-tight truncate"
                    >
                      Xác nhận đơn hàng
                    </h2>
                    <p className="text-xs text-white/85 truncate">
                      {isCrypto
                        ? 'Thanh toán bằng USDT (Crypto)'
                        : 'Thanh toán bằng QR / Alipay / Ngân hàng'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Đóng"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* White Summary Card overlapping header */}
            <div className="px-4 sm:px-5 -mt-12 relative z-10">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-4 space-y-3.5">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl ${themeSoftBg} flex items-center justify-center shrink-0 transition-colors duration-500`}
                  >
                    <ShoppingCart
                      className={`w-5 h-5 ${themeText} transition-colors duration-500`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-slate-900 text-base leading-snug">
                        {product.name}
                      </h3>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${themeSoftBg} ${themeText} transition-colors duration-500`}
                      >
                        {activeVariant.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Đơn giá:{' '}
                      {isCrypto ? (
                        <span className="font-semibold text-slate-700">
                          {formatUSD(unitPriceUSD)} USDT
                        </span>
                      ) : (
                        <>
                          <span className="font-semibold text-slate-700">
                            {formatVND(unitPriceVND)}
                          </span>{' '}
                          <span className="text-slate-400">
                            (≈ {formatCNY(toCNY(unitPriceVND))})
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Variant Switcher when product has >1 variant */}
                {product.variants.length > 1 && (
                  <div className="pt-1">
                    <p className="text-xs font-medium text-slate-500 mb-1.5">Chọn gói sản phẩm</p>
                    <div className="grid grid-cols-2 gap-2">
                      {product.variants.map((v) => {
                        const selected = v.id === activeVariant.id
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setVariantId(v.id)}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-colors duration-500 ${
                              selected
                                ? isCrypto
                                  ? 'border-[#f59e0b] bg-[#f59e0b]/10 text-[#b45309]'
                                  : 'border-[#1ea1f1] bg-[#1ea1f1]/10 text-[#0284c7]'
                                : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            <div className="truncate">{v.label}</div>
                            <div className="text-[11px] font-normal opacity-80 mt-0.5">
                              {isCrypto ? formatUSD(toUSD(v.price)) : formatVND(v.price)}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Quantity Stepper + Live Total */}
                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-500 block">Số lượng</span>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                        disabled={qty <= 1}
                        aria-label="Giảm số lượng"
                        className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-7 text-center font-bold text-slate-900 tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((prev) => prev + 1)}
                        aria-label="Tăng số lượng"
                        className={`w-8 h-8 rounded-lg text-white flex items-center justify-center transition-colors duration-500 ${themeBgHover}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-500 block">Tổng thanh toán</span>
                    {appliedCoupon && (
                      <span className="text-xs text-slate-400 line-through block">
                        {isCrypto ? `${formatUSD(subtotalUSD)} USDT` : formatVND(subtotalVND)}
                      </span>
                    )}
                    <div
                      className={`text-xl font-bold tabular-nums transition-colors duration-500 ${themeText}`}
                    >
                      {isCrypto ? `${formatUSD(finalTotalUSD)} USDT` : formatVND(finalTotalVND)}
                    </div>
                    {!isCrypto && (
                      <div className="text-xs text-slate-400 tabular-nums">
                        ≈ {formatCNY(toCNY(finalTotalVND))}
                      </div>
                    )}
                  </div>
                </div>

                {appliedCoupon && (
                  <div className="flex items-center justify-between text-xs bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl border border-emerald-100">
                    <span className="font-medium flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      Mã {appliedCoupon.code} (-{Math.round(appliedCoupon.rate * 100)}%)
                    </span>
                    <span className="font-semibold tabular-nums">
                      -{isCrypto ? formatUSD(discountUSD) : formatVND(discountVND)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Checkout Body */}
            <div className="px-4 sm:px-5 pt-4 pb-6 space-y-4">
              {/* Payment Method Cards */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                  Phương thức thanh toán
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMethod('qr')}
                    className={`p-3 rounded-2xl border-2 text-left transition-colors duration-500 flex items-center gap-2.5 ${
                      !isCrypto
                        ? 'border-[#1ea1f1] bg-[#1ea1f1]/5 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${
                        !isCrypto ? 'bg-[#1ea1f1] text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-tight">QR / Alipay / Bank</div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">VND / ≈ ¥</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('crypto')}
                    className={`p-3 rounded-2xl border-2 text-left transition-colors duration-500 flex items-center gap-2.5 ${
                      isCrypto
                        ? 'border-[#f59e0b] bg-[#f59e0b]/5 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${
                        isCrypto ? 'bg-[#f59e0b] text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <Coins className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-tight">USDT (Crypto)</div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">
                        Thanh toán USD
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Payment Instructions Box */}
              {!isCrypto ? (
                <div className="rounded-2xl border border-[#1ea1f1]/25 bg-[#1ea1f1]/5 p-4 text-center space-y-3 transition-colors duration-500">
                  <div className="inline-flex p-3 bg-white rounded-2xl shadow-sm border border-sky-100">
                    {QR_IMAGE ? (
                      <img
                        src={QR_IMAGE}
                        alt="Mã QR thanh toán"
                        className="w-40 h-40 object-contain"
                      />
                    ) : (
                      <QRCodeSVG
                        value={QR_PAYLOAD}
                        size={160}
                        level="M"
                        includeMargin={false}
                      />
                    )}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-slate-900">
                      Số tiền:{' '}
                      <span className="text-[#1ea1f1]">{formatVND(finalTotalVND)}</span>
                    </p>
                    <p className="text-xs text-slate-500">
                      Tham khảo: ≈ {formatCNY(toCNY(finalTotalVND))} • Quét mã QR rồi tải lên ảnh
                      biên lai bên dưới
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#f59e0b]/30 bg-[#f59e0b]/5 p-4 space-y-3 transition-colors duration-500">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 font-medium">Số tiền cần chuyển:</span>
                    <span className="font-bold text-[#f59e0b] tabular-nums">
                      {formatUSD(finalTotalUSD)} USDT
                    </span>
                  </div>

                  {/* Network Pills */}
                  <div>
                    <p className="text-xs font-medium text-slate-600 mb-1.5">Chọn mạng lưới</p>
                    <div className="grid grid-cols-3 gap-2">
                      {WALLETS.map((wallet) => {
                        const active = wallet.network === selectedWallet.network
                        return (
                          <button
                            key={wallet.network}
                            type="button"
                            onClick={() => {
                              setNetwork(wallet.network)
                              setCopiedWallet(false)
                            }}
                            className={`py-2 px-2 rounded-xl text-xs font-bold transition-colors duration-300 ${
                              active
                                ? 'bg-[#f59e0b] text-white shadow-sm'
                                : 'bg-white text-slate-700 border border-amber-200 hover:border-[#f59e0b]'
                            }`}
                          >
                            {wallet.network}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Wallet Address + Copy */}
                  <div>
                    <p className="text-xs text-slate-600 mb-1">
                      Địa chỉ ví <span className="font-semibold">{selectedWallet.chain}</span>
                    </p>
                    <div className="flex items-center gap-2 bg-white border border-amber-200 rounded-xl px-3 py-2">
                      <code className="font-mono text-xs text-slate-800 break-all flex-1 select-all">
                        {selectedWallet.address}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyWallet}
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-semibold transition-colors"
                      >
                        {copiedWallet ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Correct network warning */}
                  <div className="flex items-start gap-2 rounded-xl bg-amber-100/70 border border-amber-200 px-3 py-2 text-xs text-amber-900">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      Chỉ gửi <strong>USDT</strong> qua đúng mạng{' '}
                      <strong>{selectedWallet.chain}</strong>. Gửi sai mạng lưới có thể dẫn đến
                      mất tài sản.
                    </span>
                  </div>
                </div>
              )}

              {/* Coupon Checkbox & Input */}
              <div className="space-y-2">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={useCoupon}
                    onChange={(e) => handleToggleCoupon(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span>Sử dụng mã giảm giá</span>
                </label>

                {useCoupon && (
                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value)
                          if (couponError) setCouponError('')
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            handleApplyCoupon()
                          }
                        }}
                        placeholder="Nhập mã (VD: PQ10, PAULQ15)"
                        className="min-w-0 flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300 uppercase"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                      >
                        Áp dụng
                      </button>
                    </div>
                    {couponError && (
                      <p className="text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {couponError}
                      </p>
                    )}
                    {appliedCoupon && (
                      <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5">
                        <span>
                          Đã áp dụng <strong>{appliedCoupon.code}</strong> (giảm{' '}
                          {Math.round(appliedCoupon.rate * 100)}%)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedCoupon(null)
                            setCouponInput('')
                          }}
                          className="text-emerald-700 hover:text-emerald-900 font-semibold ml-2"
                        >
                          Gỡ
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Contact Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-contact"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Thông tin liên hệ <span className="text-rose-500">*</span>
                </label>
                <input
                  id="checkout-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value)
                    if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }))
                  }}
                  placeholder="Nhập SĐT, Email hoặc @Telegram của bạn"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    errors.contact
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                      : 'border-slate-200 focus:ring-slate-200'
                  }`}
                />
                {errors.contact && (
                  <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.contact}
                  </p>
                )}
              </div>

              {/* Receipt Upload */}
              <div className="space-y-1.5 relative">
                <span className="block text-sm font-semibold text-slate-800">
                  Ảnh biên lai thanh toán <span className="text-rose-500">*</span>
                </span>

                <input
                  ref={fileInputRef}
                  id="checkout-receipt"
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={handleFileChange}
                  className="sr-only"
                />

                {!receipt ? (
                  <label
                    htmlFor="checkout-receipt"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      const file = e.dataTransfer?.files?.[0]
                      if (file) {
                        handleFileChange({ target: { files: [file] } })
                      }
                    }}
                    className={`block border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors duration-500 ${themeUploadBorder}`}
                  >
                    <Upload
                      className={`w-6 h-6 mx-auto mb-1.5 transition-colors duration-500 ${
                        errors.receipt ? 'text-rose-500' : themeText
                      }`}
                    />
                    <p className="text-sm font-medium text-slate-700">
                      {receiptProcessing
                        ? 'Đang xử lý ảnh...'
                        : 'Nhấn hoặc kéo thả ảnh chụp biên lai'}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Hỗ trợ JPG, PNG (tự động tối ưu dung lượng)
                    </p>
                  </label>
                ) : (
                  <div
                    className={`border-2 border-dashed rounded-xl p-3 space-y-2 transition-colors duration-500 ${themeUploadBorder}`}
                  >
                    <div className="relative rounded-lg overflow-hidden bg-slate-100 flex items-center justify-center">
                      <img
                        src={receipt}
                        alt="Xem trước biên lai"
                        className="max-h-40 w-full object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 truncate">
                        {receiptName || 'biên-lai.jpg'}
                      </span>
                      <button
                        type="button"
                        onClick={handleRemoveReceipt}
                        className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 font-semibold shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Xóa ảnh
                      </button>
                    </div>
                  </div>
                )}

                {errors.receipt && (
                  <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.receipt}
                  </p>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={receiptProcessing}
                className={`w-full py-3.5 px-4 rounded-2xl text-white font-semibold text-sm shadow-lg transition-colors duration-500 disabled:opacity-60 ${themeBgHover} ${themeShadow}`}
              >
                Tôi đã thanh toán, tiếp tục
              </button>
            </div>
          </form>
        ) : (
          /* STEP 2: Success Screen */
          <div className="p-6 sm:p-7 space-y-5 relative">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Đóng"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 pt-2">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CircleCheck className="w-9 h-9" />
              </div>
              <h2
                id="checkout-modal-title"
                className="text-2xl font-bold text-slate-900"
              >
                Đặt hàng thành công
              </h2>
              <p className="text-sm text-slate-500">
                Đơn hàng đã được lưu. Hãy gửi xác nhận qua Telegram để được hỗ trợ kích hoạt
                tức thì.
              </p>
            </div>

            {completedOrder && (
              <>
                {/* TRX ID Box */}
                <div className="rounded-2xl bg-slate-900 text-white p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
                      Mã giao dịch
                    </span>
                    <span className="font-mono text-lg font-bold tracking-wider text-emerald-400 break-all">
                      {completedOrder.id}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyTrx}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
                  >
                    {copiedTrx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Đã chép
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Sao chép
                      </>
                    )}
                  </button>
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Sản phẩm</span>
                    <span className="font-semibold text-slate-900 text-right">
                      {completedOrder.productName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Biến thể</span>
                    <span className="font-medium text-slate-800 text-right">
                      {completedOrder.variantLabel}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Số lượng</span>
                    <span className="font-semibold text-slate-900">{completedOrder.qty}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Phương thức</span>
                    <span className="font-medium text-slate-800 text-right">
                      {completedOrder.method === 'crypto'
                        ? `USDT (${completedOrder.network})`
                        : 'QR / Alipay / Bank'}
                    </span>
                  </div>
                  {completedOrder.coupon && (
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Mã giảm giá</span>
                      <span className="font-semibold text-emerald-600">
                        {completedOrder.coupon}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">Liên hệ</span>
                    <span className="font-medium text-slate-800 text-right break-all">
                      {completedOrder.contact}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-slate-200 flex justify-between items-baseline gap-3">
                    <span className="font-semibold text-slate-700">Tổng tiền</span>
                    <span className="text-lg font-bold text-emerald-600 tabular-nums text-right">
                      {completedOrder.currency === 'USD'
                        ? `${formatUSD(completedOrder.total)} USDT`
                        : formatVND(completedOrder.total)}
                    </span>
                  </div>
                </div>

                {/* Telegram CTA & Close */}
                <div className="space-y-2.5">
                  <a
                    href={buildTelegramConfirmUrl(completedOrder)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-2xl bg-[#229ED9] hover:bg-[#1c8cc2] text-white font-semibold text-sm shadow-lg shadow-[#229ED9]/25 flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Mở Telegram gửi xác nhận
                  </a>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full py-3 px-4 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
                  >
                    Đóng
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

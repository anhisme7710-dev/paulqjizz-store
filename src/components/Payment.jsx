import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import {
  AlertTriangle,
  Check,
  Coins,
  Copy,
  QrCode,
  Send,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import {
  BRAND,
  DEFAULT_WALLET,
  RATES,
  WALLETS,
} from '../data/config.js'
import { formatVND } from '../data/products.js'

const KPI_ITEMS = [
  { value: '< 5 phút', label: 'Xử lý' },
  { value: 'Tự động', label: 'Nạp tiền' },
  { value: '100%', label: 'An toàn' },
]

const PRESET_AMOUNTS = [10, 20, 50, 100, 200]

export default function Payment() {
  const [selectedNetwork, setSelectedNetwork] = useState(DEFAULT_WALLET)
  const [amount, setAmount] = useState('')
  const [copiedKey, setCopiedKey] = useState(null)

  const activeWallet =
    WALLETS.find((w) => w.network === selectedNetwork) || WALLETS[0]

  const numericAmount = parseFloat(amount)
  const hasValidAmount = Number.isFinite(numericAmount) && numericAmount > 0
  const estimatedVnd = hasValidAmount
    ? Math.round(numericAmount * RATES.VND_PER_USD)
    : 0

  const handleCopy = async (text, key) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopiedKey(key)
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr))
      }, 2000)
    } catch {
      setCopiedKey(key)
      setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr))
      }, 2000)
    }
  }

  return (
    <section
      id="payment"
      className="relative bg-[#141624] text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle ambient cosmic glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left column */}
        <div className="min-w-0">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-amber-500/10 text-[#f59e0b] border border-amber-500/20 mb-5">
            / Thanh toán
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Nạp USDT{' '}
            <span className="text-[#f59e0b]">Tự động &amp; An toàn</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8">
            Hỗ trợ nạp USDT tự động trên 3 mạng lưới phổ biến: TRC20, BEP20 và
            ERC20. Chỉ cần chọn mạng lưới, nhập số tiền muốn nạp để hệ thống tự
            tạo mã QR quét nhanh — xác minh minh bạch, kích hoạt trong vài phút.
          </p>

          {/* Stacked info cards */}
          <div className="space-y-4 mb-8">
            {/* Card 1: Crypto USDT listing ALL wallets */}
            <div className="bg-white/5 hover:bg-white/[0.07] border border-white/10 rounded-2xl p-5 transition-colors">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#f59e0b]/15 text-[#f59e0b] flex items-center justify-center shrink-0">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white text-base sm:text-lg">
                      Crypto USDT (Tự động)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Hỗ trợ TRC20, BEP20 &amp; ERC20 — xác nhận toàn cầu
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Xác thực an toàn
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/25">
                  <Zap className="w-3.5 h-3.5" />
                  Tạo QR tự động
                </span>
              </div>

              <div className="space-y-2.5">
                {WALLETS.map((wallet) => {
                  const key = `left-${wallet.network}`
                  const isCopied = copiedKey === key
                  const isSelected = wallet.network === activeWallet.network
                  return (
                    <div
                      key={wallet.network}
                      onClick={() => setSelectedNetwork(wallet.network)}
                      className={`flex items-center gap-2.5 sm:gap-3 bg-[#141624]/80 border rounded-xl px-3 py-2.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#f59e0b]/70 bg-amber-500/5'
                          : 'border-white/10 hover:border-amber-500/40'
                      }`}
                    >
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-bold tracking-wide bg-amber-500/15 text-amber-300 border border-amber-500/25 shrink-0">
                        {wallet.network}
                      </span>
                      <span
                        title={wallet.address}
                        className="font-mono text-xs sm:text-[13px] text-slate-200 truncate min-w-0 flex-1"
                      >
                        {wallet.address}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleCopy(wallet.address, key)
                        }}
                        aria-label={`Sao chép địa chỉ ví ${wallet.network}`}
                        className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          isCopied
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Card 2: Orange support banner */}
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5">
              <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
              <p className="text-sm text-orange-200/90 leading-relaxed">
                Gặp sự cố khi nạp tiền hoặc cần hỗ trợ xác nhận đơn hàng? Liên
                hệ ngay Telegram{' '}
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-orange-300 underline decoration-orange-400/60 underline-offset-4 hover:text-white transition-colors"
                >
                  @{BRAND.telegram}
                </a>{' '}
                để được hỗ trợ trực tiếp 24/7.
              </p>
            </div>
          </div>

          {/* 3 glass KPI boxes */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {KPI_ITEMS.map((item) => (
              <div
                key={item.label}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-3 sm:p-4 text-center"
              >
                <div className="text-base sm:text-2xl font-bold text-white whitespace-nowrap">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Interactive USDT Auto-Deposit Card */}
        <div className="min-w-0">
          <div className="bg-[#1c1f33] rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/10 shadow-2xl">
            {/* USDT icon badge */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#f59e0b]/15 border border-[#f59e0b]/30 flex items-center justify-center shrink-0">
                <span className="text-2xl font-bold text-[#f59e0b] leading-none">
                  ₮
                </span>
              </div>
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-bold text-white">
                    Nạp USDT tự động
                  </h3>
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#f59e0b]/15 text-[#f59e0b]">
                    Crypto
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-0.5">
                  Chọn mạng lưới và nhập số tiền muốn nạp để tạo mã QR
                </p>
              </div>
            </div>

            {/* Network sub-pills */}
            <div className="grid grid-cols-3 gap-2 mb-5">
              {WALLETS.map((wallet) => {
                const isActive = wallet.network === activeWallet.network
                return (
                  <button
                    key={wallet.network}
                    type="button"
                    onClick={() => setSelectedNetwork(wallet.network)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                      isActive
                        ? 'bg-[#f59e0b] text-slate-950 border-[#f59e0b] shadow-md shadow-[#f59e0b]/20'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {wallet.network}
                  </button>
                )
              })}
            </div>

            {/* Deposit amount input */}
            <div className="mb-5">
              <label
                htmlFor="usdt-deposit-amount"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Số tiền muốn nạp (USDT)
              </label>
              <div className="relative flex items-center">
                <input
                  id="usdt-deposit-amount"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Nhập số USDT (VD: 50)"
                  className="w-full pl-4 pr-16 py-3 rounded-xl bg-[#141624] border border-white/15 text-white placeholder:text-slate-500 text-base font-semibold focus:outline-none focus:border-[#f59e0b] focus:ring-2 focus:ring-[#f59e0b]/25 tabular-nums transition-colors"
                />
                <span className="absolute right-4 text-xs font-bold tracking-wide text-[#f59e0b] select-none">
                  USDT
                </span>
              </div>

              {/* Quick-fill preset chips */}
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                {PRESET_AMOUNTS.map((preset) => {
                  const isSelected = numericAmount === preset
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(String(preset))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        isSelected
                          ? 'bg-[#f59e0b] text-slate-950 border-[#f59e0b]'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {preset} USDT
                    </button>
                  )
                })}
                {amount && (
                  <button
                    type="button"
                    onClick={() => setAmount('')}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    Xóa
                  </button>
                )}
              </div>

              {hasValidAmount && (
                <p className="text-xs text-slate-400 mt-2">
                  Quy đổi ước tính:{' '}
                  <span className="font-semibold text-emerald-400 tabular-nums">
                    ≈ {formatVND(estimatedVnd)}
                  </span>
                </p>
              )}
            </div>

            {/* Dynamic QR Code block */}
            <div className="mb-5">
              {hasValidAmount ? (
                <div className="rounded-2xl bg-[#141624] border border-[#f59e0b]/35 p-5 flex flex-col items-center text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f59e0b]/15 text-[#f59e0b] text-xs font-semibold mb-4">
                    <QrCode className="w-3.5 h-3.5" />
                    <span>
                      {numericAmount} USDT • {activeWallet.network}
                    </span>
                  </div>

                  <div className="p-3 bg-white rounded-2xl shadow-lg">
                    <QRCodeSVG
                      value={activeWallet.address}
                      size={184}
                      level="M"
                      className="w-[184px] h-[184px] max-w-full"
                    />
                  </div>

                  <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                    Quét mã QR bằng ví crypto để chuyển đúng{' '}
                    <span className="font-semibold text-white">
                      {numericAmount} USDT
                    </span>{' '}
                    qua mạng{' '}
                    <span className="font-semibold text-[#f59e0b]">
                      {activeWallet.chain}
                    </span>
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-white/15 bg-[#141624]/60 p-6 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 mb-3">
                    <QrCode className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-slate-300">
                    Mã QR sẽ tự động xuất hiện tại đây
                  </p>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs">
                    Nhập số tiền USDT muốn nạp ở trên để tạo mã QR tự động
                  </p>
                </div>
              )}
            </div>

            {/* Info table (always visible below QR) */}
            <div className="bg-[#141624] rounded-2xl border border-white/10 divide-y divide-white/10 overflow-hidden mb-5">
              <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <span className="text-slate-400">Mạng lưới</span>
                <span className="font-semibold text-white">
                  {activeWallet.chain}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <span className="text-slate-400">Token</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {activeWallet.token}
                </span>
              </div>
              {hasValidAmount && (
                <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                  <span className="text-slate-400">Số tiền nạp</span>
                  <span className="font-bold text-[#f59e0b] tabular-nums">
                    {numericAmount} USDT
                  </span>
                </div>
              )}
              <div className="px-4 py-3.5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm text-slate-400">Địa chỉ ví</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        activeWallet.address,
                        `right-${activeWallet.network}`,
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                      copiedKey === `right-${activeWallet.network}`
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-[#f59e0b]/15 text-[#f59e0b] hover:bg-[#f59e0b]/25'
                    }`}
                  >
                    {copiedKey === `right-${activeWallet.network}` ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Đã sao chép!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="font-mono text-xs sm:text-sm text-white break-all bg-white/5 rounded-xl px-3 py-2.5 border border-white/10">
                  {activeWallet.address}
                </div>
              </div>
            </div>

            {/* Amber warning */}
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 flex items-start gap-3 mb-6">
              <AlertTriangle className="w-5 h-5 text-[#f59e0b] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-amber-200/90 leading-relaxed">
                Lưu ý: Vui lòng{' '}
                <span className="font-semibold text-amber-300">
                  chỉ gửi USDT đúng mạng {activeWallet.chain}
                </span>
                . Chuyển sai mạng lưới hoặc sai token có thể gây mất tài sản
                không thể khôi phục.
              </p>
            </div>

            {/* Amber Telegram support CTA */}
            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-xl bg-[#f59e0b] hover:bg-amber-400 text-slate-950 font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#f59e0b]/20"
            >
              <Send className="w-4 h-4" />
              <span>Liên hệ Telegram nhận hỗ trợ</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

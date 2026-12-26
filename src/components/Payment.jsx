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
  QR_IMAGE,
  QR_PAYLOAD,
  WALLETS,
} from '../data/config.js'

const KPI_ITEMS = [
  { value: '< 5 phút', label: 'Xử lý' },
  { value: 'Tức thì', label: 'Kích hoạt' },
  { value: '100%', label: 'An toàn' },
]

export default function Payment() {
  const [activeTab, setActiveTab] = useState('qr') // 'qr' | 'crypto'
  const [selectedNetwork, setSelectedNetwork] = useState(DEFAULT_WALLET)
  const [copiedKey, setCopiedKey] = useState(null)

  const activeWallet =
    WALLETS.find((w) => w.network === selectedNetwork) || WALLETS[0]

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
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left column */}
        <div className="min-w-0">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-5">
            / Thanh toán
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Thanh toán{' '}
            <span className="text-purple-400">Đơn giản &amp; An toàn</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8">
            Hỗ trợ đa dạng phương thức thanh toán từ chuyển khoản QR ngân hàng,
            Alipay đến USDT Crypto trên nhiều mạng lưới. Xác minh minh bạch,
            kích hoạt tài khoản trong vài phút.
          </p>

          {/* 3 stacked cards */}
          <div className="space-y-4 mb-8">
            {/* Card 1: QR / Chuyển khoản / Alipay */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setActiveTab('qr')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveTab('qr')
                }
              }}
              className="bg-[#1c1f33] border border-blue-500/50 rounded-2xl p-5 transition-colors hover:border-[#1ea1f1] cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#1ea1f1]/15 text-[#1ea1f1] flex items-center justify-center shrink-0">
                  <QrCode className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-white text-base sm:text-lg">
                    QR / Chuyển khoản / Alipay
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Quét mã QR ngân hàng nội địa hoặc Alipay nhanh chóng, không
                    phát sinh phụ phí.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Xác thực an toàn
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/15 text-blue-300 border border-blue-500/25">
                      <Zap className="w-3.5 h-3.5" />
                      Xử lý tức thì
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Crypto USDT listing ALL wallets */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-colors">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setActiveTab('crypto')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveTab('crypto')
                  }
                }}
                className="flex items-center justify-between gap-3 mb-4 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#f59e0b]/15 text-[#f59e0b] flex items-center justify-center shrink-0">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white text-base sm:text-lg">
                      Crypto USDT
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Hỗ trợ TRC20, BEP20 &amp; ERC20 — xác nhận toàn cầu
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {WALLETS.map((wallet) => {
                  const key = `left-${wallet.network}`
                  const isCopied = copiedKey === key
                  return (
                    <div
                      key={wallet.network}
                      onClick={() => {
                        setActiveTab('crypto')
                        setSelectedNetwork(wallet.network)
                      }}
                      className="flex items-center gap-2.5 sm:gap-3 bg-[#141624]/80 border border-white/10 hover:border-amber-500/40 rounded-xl px-3 py-2.5 transition-colors cursor-pointer"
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

            {/* Card 3: Orange support banner */}
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5">
              <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
              <p className="text-sm text-orange-200/90 leading-relaxed">
                Gặp sự cố khi thanh toán hoặc cần hỗ trợ xác nhận đơn hàng? Liên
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

        {/* Right column: Interactive Payment Card */}
        <div className="min-w-0">
          <div className="bg-[#1c1f33] rounded-3xl p-8 lg:p-12 border border-white/10 shadow-2xl transition-colors duration-300">
            {/* Top pill tabs */}
            <div className="flex p-1.5 rounded-full bg-[#141624] border border-white/10 mb-8">
              <button
                type="button"
                onClick={() => setActiveTab('qr')}
                className={`flex-1 py-2.5 px-2.5 sm:px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-300 flex items-center justify-center gap-1.5 sm:gap-2 ${
                  activeTab === 'qr'
                    ? 'bg-[#1ea1f1] text-white shadow-lg shadow-[#1ea1f1]/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <QrCode className="w-4 h-4 shrink-0" />
                <span>QR / Alipay</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('crypto')}
                className={`flex-1 py-2.5 px-2.5 sm:px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-300 flex items-center justify-center gap-1.5 sm:gap-2 ${
                  activeTab === 'crypto'
                    ? 'bg-[#f59e0b] text-slate-950 shadow-lg shadow-[#f59e0b]/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Coins className="w-4 h-4 shrink-0" />
                <span>USDT (Crypto)</span>
              </button>
            </div>

            {activeTab === 'qr' ? (
              <div>
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white">
                    Quét mã QR thanh toán
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Hỗ trợ ứng dụng Ngân hàng Việt Nam &amp; Alipay
                  </p>
                </div>

                {/* White 256x256 QR frame with 4 blue viewfinder corners */}
                <div className="relative mx-auto w-64 h-64 max-w-full p-4 bg-white rounded-2xl shadow-xl flex items-center justify-center">
                  {/* 4 blue viewfinder corners */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 -left-2 w-7 h-7 border-t-4 border-l-4 border-[#1ea1f1] rounded-tl-xl"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 -right-2 w-7 h-7 border-t-4 border-r-4 border-[#1ea1f1] rounded-tr-xl"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 -left-2 w-7 h-7 border-b-4 border-l-4 border-[#1ea1f1] rounded-bl-xl"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 -right-2 w-7 h-7 border-b-4 border-r-4 border-[#1ea1f1] rounded-br-xl"
                  />

                  {QR_IMAGE ? (
                    <img
                      src={QR_IMAGE}
                      alt="Mã QR thanh toán PaulQjizz"
                      className="w-full h-full object-contain rounded-lg"
                    />
                  ) : (
                    <QRCodeSVG
                      value={QR_PAYLOAD}
                      size={216}
                      level="M"
                      className="w-full h-full max-w-[216px] max-h-[216px]"
                    />
                  )}
                </div>

                <p className="text-center text-xs text-slate-400 mt-5">
                  Sau khi chuyển khoản, gửi biên lai qua Telegram{' '}
                  <a
                    href={BRAND.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1ea1f1] hover:underline font-medium"
                  >
                    @{BRAND.telegram}
                  </a>{' '}
                  để kích hoạt ngay.
                </p>

                {/* Emerald warranty note box */}
                <div className="mt-7 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed">
                    <span className="font-semibold text-emerald-300">
                      Bảo hành trọn gói 100%:
                    </span>{' '}
                    Cam kết 1 đổi 1 suốt thời gian sử dụng và hoàn tiền ngay nếu
                    không kích hoạt được tài khoản.
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {/* USDT icon badge */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#f59e0b]/15 border border-[#f59e0b]/30 flex items-center justify-center shrink-0">
                    <span className="text-2xl font-bold text-[#f59e0b] leading-none">
                      ₮
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white">
                        Thanh toán USDT
                      </h3>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#f59e0b]/15 text-[#f59e0b]">
                        Crypto
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mt-0.5">
                      Chọn mạng lưới phù hợp trước khi chuyển tiền
                    </p>
                  </div>
                </div>

                {/* Network sub-pills */}
                <div className="grid grid-cols-3 gap-2 mb-6">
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

                {/* Info table */}
                <div className="bg-[#141624] rounded-2xl border border-white/10 divide-y divide-white/10 overflow-hidden mb-5">
                  <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
                    <span className="text-slate-400">Mạng lưới</span>
                    <span className="font-semibold text-white">
                      {activeWallet.chain}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
                    <span className="text-slate-400">Token</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      {activeWallet.token}
                    </span>
                  </div>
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
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

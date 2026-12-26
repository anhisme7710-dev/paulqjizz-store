import { Bot, ChevronRight, CircleCheck, Send } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { BRAND } from '../data/config.js'
import { PRODUCTS } from '../data/products.js'
import { flashProduct, scrollToId } from '../lib/scroll.js'

export default function Footer() {
  const { setLoginOpen, todayCount } = useApp()

  const handleProductClick = (productId) => {
    const el = document.getElementById(`product-${productId}`)
    if (el) {
      flashProduct(productId)
    } else {
      scrollToId('products')
    }
  }

  return (
    <footer className="bg-[#0f111e] text-white border-t border-white/10">
      {/* CTA Block */}
      <div className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[260px] rounded-full bg-purple-600/15 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight mb-4">
            Sẵn sàng nâng cấp trải nghiệm AI của bạn?
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-8">
            Kích hoạt dưới 5 phút, bảo hành 1 đổi 1 trọn gói và hỗ trợ trực tiếp
            24/7 qua Telegram.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToId('products')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-colors shadow-lg shadow-purple-600/25"
            >
              <span>Chọn gói ngay</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold backdrop-blur-sm transition-colors"
            >
              Đăng ký miễn phí
            </button>
          </div>
        </div>
      </div>

      {/* Sitemap 5-column grid */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand (col-span-2) */}
          <div className="sm:col-span-2 lg:col-span-2">
            <button
              type="button"
              onClick={() => scrollToId('home')}
              className="inline-flex items-center gap-2.5 group"
            >
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-600/20">
                <Bot className="w-5 h-5 text-white" />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                {BRAND.name}
              </span>
              <CircleCheck
                className="w-5 h-5 text-[#1ea1f1]"
                aria-label="Đã xác minh"
              />
            </button>

            <p className="text-slate-400 text-sm leading-relaxed mt-4 max-w-sm">
              Nền tảng cung cấp tài khoản và gói nâng cấp AI cao cấp uy tín hàng
              đầu — Gemini Ultra, Claude Max, Cursor Ultra và ChatGPT Pro. Kích
              hoạt siêu tốc, bảo hành trọn gói.
            </p>

            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              <Send className="w-3.5 h-3.5 text-[#1ea1f1]" />
              <span>Telegram @{BRAND.telegram}</span>
            </a>
          </div>

          {/* Sản phẩm */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Sản phẩm
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => handleProductClick(product.id)}
                    className="hover:text-purple-400 transition-colors text-left"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Thanh toán */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Thanh toán
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('payment')}
                  className="hover:text-purple-400 transition-colors text-left"
                >
                  QR / Chuyển khoản
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('payment')}
                  className="hover:text-purple-400 transition-colors text-left"
                >
                  Alipay
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('payment')}
                  className="hover:text-purple-400 transition-colors text-left"
                >
                  USDT (TRC20)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('payment')}
                  className="hover:text-purple-400 transition-colors text-left"
                >
                  USDT (BEP20 / ERC20)
                </button>
              </li>
            </ul>
          </div>

          {/* Hỗ trợ */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Hỗ trợ
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('about')}
                  className="hover:text-purple-400 transition-colors text-left"
                >
                  Về chúng tôi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('testimonials')}
                  className="hover:text-purple-400 transition-colors text-left"
                >
                  Đánh giá khách hàng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId('contact')}
                  className="hover:text-purple-400 transition-colors text-left"
                >
                  Liên hệ hỗ trợ
                </button>
              </li>
              <li>
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition-colors"
                >
                  Telegram @{BRAND.telegram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-purple-400 transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 items-center gap-3">
          {/* Bottom-left subtle mono counter */}
          <div className="flex items-center justify-center sm:justify-start">
            <div
              data-testid="today-orders-counter"
              className="inline-flex items-center gap-2 font-mono text-xs text-slate-500"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
              <span>{todayCount}</span>
              <span>orders today</span>
            </div>
          </div>

          {/* Centered copyright */}
          <p className="text-center text-xs sm:text-sm text-slate-400">
            © 2026 {BRAND.name}. All rights reserved.
          </p>

          {/* Right spacer for centered balance on desktop */}
          <div className="hidden sm:block" aria-hidden="true" />
        </div>
      </div>
    </footer>
  )
}

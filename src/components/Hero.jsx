import { ChevronDown, ShieldCheck } from 'lucide-react'
import CosmicCanvas from './CosmicCanvas.jsx'
import { PRODUCTS, formatVND } from '../data/products.js'
import { useApp } from '../context/AppContext.jsx'
import { scrollToId } from '../lib/scroll.js'
import { t } from '../i18n/vi.js'

export default function Hero() {
  const { openProductsModal } = useApp()

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0c0e1a] overflow-hidden flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Cosmic animated canvas background */}
      <CosmicCanvas />

      {/* Big atmospheric glow blobs (blue top-right, purple bottom-left) */}
      <div
        aria-hidden="true"
        className="absolute -top-28 -right-28 w-[420px] h-[420px] lg:w-[620px] lg:h-[620px] rounded-full bg-blue-600/25 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -left-28 w-[420px] h-[420px] lg:w-[620px] lg:h-[620px] rounded-full bg-purple-600/25 blur-[130px] pointer-events-none"
      />

      {/* Smooth bottom gradient fade into #0c0e1a */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0c0e1a] via-[#0c0e1a]/75 to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 6 cols: Trust badge, glowing H1, floating serif desc, CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-medium text-slate-200 mb-7 shadow-lg shadow-purple-950/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Nền tảng AI Cao Cấp Đáng Tin Cậy</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[5rem] font-bold leading-[1.15] tracking-tight font-outfit mb-6">
              <span className="block text-white text-glow-white">Tài khoản AI</span>
              <span className="block pb-1 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent text-glow-color">
                Cao Cấp
              </span>
            </h1>

            <p
              className="italic font-light font-serif text-xl sm:text-2xl text-slate-200/90 leading-relaxed max-w-xl mb-10 animate-aesthetic-float"
              style={{
                textShadow: '0 0 22px rgba(168, 85, 247, 0.35), 0 0 8px rgba(255, 255, 255, 0.15)',
              }}
            >
              {t.hero.desc}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openProductsModal('all')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-base shadow-lg shadow-purple-500/25 hover:scale-105 active:scale-[0.99] transition-all duration-200"
              >
                <span>Xem các gói</span>
                <ChevronDown className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToId('payment')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/25 text-white font-semibold text-base backdrop-blur-md transition-all duration-200"
              >
                <span>Phương thức thanh toán</span>
              </button>
            </div>
          </div>

          {/* Right 6 cols: Dark glass showcase frame with 2x3 product mini-cards */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Glow halos behind frame */}
              <div
                aria-hidden="true"
                className="absolute -top-6 -right-6 w-56 h-56 rounded-full bg-blue-500/30 blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-6 w-56 h-56 rounded-full bg-purple-600/35 blur-3xl pointer-events-none"
              />

              {/* Dark glass frame */}
              <div className="relative rounded-3xl bg-[#131629]/80 border border-white/15 backdrop-blur-xl p-4 sm:p-6 shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    Chọn nhanh gói AI
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {PRODUCTS.map((product) => {
                    const lowestPrice = Math.min(...product.variants.map((v) => v.price))
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => openProductsModal(product.id)}
                        className="group flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-left transition-all duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:bg-white/[0.08] hover:border-purple-500/70 hover:shadow-[0_0_24px_rgba(168,85,247,0.35)] focus:outline-none focus:ring-2 focus:ring-purple-500/60"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 rounded-xl object-cover shrink-0 border border-white/15 shadow-sm"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-purple-200 transition-colors">
                            {product.name}
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-purple-400 truncate mt-0.5">
                            {formatVND(lowestPrice)}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

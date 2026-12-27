import { useEffect, useState } from 'react'
import { LayoutGrid, ShieldCheck, X } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'
import { useApp } from '../context/AppContext.jsx'
import ProductCard from './ProductCard.jsx'
import { useBodyScrollLock, useEscapeKey } from './modals/modalUtils.js'

export default function Products() {
  const { productsModal, closeProductsModal } = useApp()
  const isOpen = productsModal != null

  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    if (productsModal) {
      setActiveTab(productsModal.activeTab || 'all')
    }
  }, [productsModal])

  useBodyScrollLock(isOpen)
  useEscapeKey(isOpen, closeProductsModal)

  if (!isOpen) return null

  const selectedProduct =
    activeTab === 'all' ? null : PRODUCTS.find((p) => p.id === activeTab) || null

  return (
    <div
      className="fixed inset-0 z-50 bg-[#070812]/85 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="products-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeProductsModal()
      }}
    >
      <div
        className="min-h-full w-full flex flex-col"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeProductsModal()
        }}
      >
        {/* Sticky modal header with title, close button, and scrollable tab bar */}
        <div className="sticky top-0 z-30 bg-[#0c0e1a]/95 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3 sm:pt-5 sm:pb-4">
            <div className="flex items-center justify-between gap-4 mb-3.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2
                    id="products-modal-title"
                    className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                  >
                    Danh mục <span className="text-purple-400">sản phẩm</span>
                  </h2>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    Bảo hành 30 ngày
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5 truncate">
                  Chọn tab để xem chi tiết từng gói hoặc xem tất cả sản phẩm
                </p>
              </div>

              <button
                type="button"
                onClick={closeProductsModal}
                aria-label="Đóng danh mục sản phẩm"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable tab bar */}
            <div
              role="tablist"
              aria-label="Chọn gói sản phẩm AI"
              className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap ${
                  activeTab === 'all'
                    ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-600/30'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                <span>Tất cả ({PRODUCTS.length})</span>
              </button>

              {PRODUCTS.map((product) => {
                const isActive = activeTab === product.id
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(product.id)}
                    className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-purple-600 text-white border-purple-500 shadow-lg shadow-purple-600/30'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="w-5 h-5 rounded-md object-cover border border-white/15 shrink-0"
                    />
                    <span>{product.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Modal content */}
        <div
          className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeProductsModal()
          }}
        >
          {selectedProduct ? (
            <div className="max-w-md mx-auto pt-2">
              <ProductCard key={selectedProduct.id} product={selectedProduct} />
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition-colors"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Xem tất cả gói</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-2 items-stretch">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

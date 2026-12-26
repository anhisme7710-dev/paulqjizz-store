import { useState } from 'react'
import { CircleCheck, Clock, Minus, Plus, ShieldCheck } from 'lucide-react'
import { formatVND, getVariant } from '../data/products.js'
import { useApp } from '../context/AppContext.jsx'

export default function ProductCard({ product }) {
  const { openCheckout } = useApp()
  const [variantId, setVariantId] = useState(product.variants[0]?.id)
  const [qty, setQty] = useState(1)

  const activeVariant = getVariant(product, variantId)
  const hasMultipleVariants = product.variants.length > 1

  const handleDecrease = () => setQty((prev) => Math.max(1, prev - 1))
  const handleIncrease = () => setQty((prev) => prev + 1)

  return (
    <article
      id={`product-${product.id}`}
      className={`group relative rounded-3xl p-6 sm:p-8 border border-white/10 overflow-visible flex flex-col transition-all duration-300 hover:border-white/20 ${
        product.featured
          ? 'ring-2 ring-purple-500 shadow-[0_0_45px_rgba(168,85,247,0.22)]'
          : 'shadow-xl shadow-black/30'
      }`}
    >
      {/* Clipped neon animated background + dark gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none"
      >
        <div className="absolute inset-0 neon-card-bg opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#15182b]/60 to-[#15182b]/90" />
      </div>

      {/* Top-right floating badge — outside clipped layer so never clipped */}
      {product.badge && (
        <span
          className={`absolute -top-3.5 right-6 z-20 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide text-white shadow-lg border border-white/20 whitespace-nowrap ${
            product.featured
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 shadow-purple-500/40'
              : ''
          }`}
          style={!product.featured ? { backgroundColor: product.accent.bg } : undefined}
        >
          {product.badge}
        </span>
      )}

      {/* Card content */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Square image with dark mix-blend-multiply overlay fading on hover + slow zoom */}
        <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 bg-[#0c0e1a] border border-white/10">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#15182b]/60 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c0e1a]/65 to-transparent pointer-events-none"
          />
        </div>

        {/* Name & description */}
        <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-slate-300/85 leading-relaxed line-clamp-2 mb-5 min-h-[2.75rem]">
          {product.desc}
        </p>

        {/* Segmented pill variant toggle (only when >1 variant) */}
        {hasMultipleVariants && (
          <div
            role="tablist"
            aria-label={`Chọn gói ${product.name}`}
            className="grid grid-cols-2 gap-1 p-1 rounded-full bg-white/5 border border-white/10 mb-5"
          >
            {product.variants.map((variant) => {
              const isActive = activeVariant?.id === variant.id
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setVariantId(variant.id)}
                  className={`px-3 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 truncate ${
                    isActive
                      ? `${product.accent.btn} text-white shadow-md border border-white/15`
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {variant.label}
                </button>
              )
            })}
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-4 flex-wrap">
          <span className="text-4xl font-bold text-white tracking-tight">
            {formatVND(activeVariant?.price ?? 0)}
          </span>
          <span className="text-sm font-medium text-slate-400">/tháng</span>
        </div>

        {/* Glass stat bar */}
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm text-xs sm:text-sm text-slate-300 mb-5">
          <Clock className="w-4 h-4 text-purple-400 shrink-0" />
          <span>
            Đã bán{' '}
            <strong className="font-semibold text-white">
              {product.sold.toLocaleString('en-US')}
            </strong>{' '}
            đơn
          </span>
        </div>

        {/* Feature list */}
        <ul className="space-y-2.5 mb-6">
          {product.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200/90">
              <CircleCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Footer: Qty stepper, warranty note, full-width Mua ngay button */}
        <div className="mt-auto pt-6 border-t border-white/10 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-300">Số lượng</span>
            <div className="inline-flex items-center gap-3 p-1 rounded-full bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={qty <= 1}
                aria-label="Giảm số lượng"
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="min-w-[1.75rem] text-center text-sm font-bold text-white tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                aria-label="Tăng số lượng"
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm transition-transform active:scale-95 ${product.accent.btn}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs font-medium text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Bảo hành hoàn tiền 30 ngày</span>
          </div>

          <button
            type="button"
            onClick={() => openCheckout(product, activeVariant?.id, qty)}
            className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg border border-white/10 transition-all duration-200 hover:brightness-110 active:scale-[0.99] ${product.accent.btn}`}
            style={{
              boxShadow: `0 12px 26px -6px ${product.accent.bg}66`,
            }}
          >
            Mua ngay
          </button>
        </div>
      </div>
    </article>
  )
}

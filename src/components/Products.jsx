import { ShieldCheck } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'
import ProductCard from './ProductCard.jsx'

export default function Products() {
  return (
    <section
      id="products"
      className="relative bg-[#0c0e1a] py-20 lg:py-28 overflow-x-clip"
    >
      {/* Subtle background ambience */}
      <div
        aria-hidden="true"
        className="absolute top-24 left-1/2 -translate-x-1/2 w-[680px] h-[260px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs sm:text-sm font-semibold tracking-wide mb-5">
            Danh mục sản phẩm
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Chọn gói <span className="text-purple-400">AI cao cấp</span> phù hợp nhất
          </h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-7">
            Tài khoản chính hãng với mức giá tối ưu, kích hoạt nhanh chóng và hỗ trợ kỹ thuật tận tâm 24/7.
          </p>

          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Bảo hành hoàn tiền 30 ngày cho mọi sản phẩm</span>
          </div>
        </div>

        {/* 6-product responsive grid with top breathing room for unclipped badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-2 items-stretch">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

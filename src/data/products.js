import { RATES } from './config.js'

export const PRODUCTS = [
  {
    id: 'gemini-ultra',
    name: 'Gemini Ultra',
    shortName: 'Gemini',
    desc: 'Mô hình AI mạnh nhất của Google, tích hợp Gmail, Docs và 2TB lưu trữ. Phù hợp cho công việc và học tập.',
    badge: 'Phổ biến',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
    accent: {
      name: 'blue',
      btn: 'bg-blue-600 hover:bg-blue-700',
      ring: 'ring-blue-500',
      text: 'text-blue-500',
      bg: '#3b82f6',
    },
    sold: 1240,
    features: [
      'Truy cập Gemini Ultra mới nhất',
      'Tích hợp Google Workspace',
      '2TB lưu trữ Google One',
      'Bảo hành trọn gói suốt thời gian sử dụng',
    ],
    variants: [
      { id: 'owner', label: 'Nạp chính chủ', price: 450000 },
      { id: 'ready', label: 'Tài khoản có sẵn', price: 350000 },
    ],
  },
  {
    id: 'claude-5x',
    name: 'Claude 5x',
    shortName: 'Claude 5x',
    desc: 'Claude Max với hạn mức gấp 5 lần Pro. Lý tưởng cho viết lách, phân tích và lập trình chuyên sâu.',
    badge: 'Bán chạy nhất',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80',
    accent: {
      name: 'orange',
      btn: 'bg-orange-500 hover:bg-orange-600',
      ring: 'ring-orange-500',
      text: 'text-orange-500',
      bg: '#f97316',
    },
    sold: 2180,
    features: [
      'Hạn mức sử dụng gấp 5 lần Pro',
      'Hỗ trợ Claude Code đầy đủ',
      'Ưu tiên truy cập mô hình mới nhất',
      'Hỗ trợ kỹ thuật 24/7 qua Telegram',
    ],
    variants: [
      { id: 'owner', label: 'Nạp chính chủ', price: 2650000 },
      { id: 'ready', label: 'Tài khoản có sẵn', price: 2350000 },
    ],
  },
  {
    id: 'claude-20x',
    name: 'Claude 20x',
    shortName: 'Claude 20x',
    desc: 'Gói cao cấp nhất của Anthropic với hạn mức gấp 20 lần. Dành cho đội ngũ và lập trình viên chuyên nghiệp.',
    badge: '⚡ Hot tuần này',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
    accent: {
      name: 'slate-dark',
      btn: 'bg-slate-700 hover:bg-slate-600',
      ring: 'ring-slate-500',
      text: 'text-slate-300',
      bg: '#334155',
    },
    sold: 860,
    features: [
      'Hạn mức sử dụng gấp 20 lần Pro',
      'Claude Code chuyên sâu không lo giới hạn',
      'Ngữ cảnh dài và ưu tiên tốc độ phản hồi',
      'Bảo hành 1 đổi 1 trọn gói',
    ],
    variants: [
      { id: 'owner', label: 'Nạp chính chủ', price: 5200000 },
      { id: 'ready', label: 'Tài khoản có sẵn', price: 4750000 },
    ],
  },
  {
    id: 'cursor-ultra',
    name: 'Cursor Ultra',
    shortName: 'Cursor',
    desc: 'Trình soạn thảo code AI hàng đầu với hạn mức Ultra. Tăng tốc lập trình và review code gấp nhiều lần.',
    badge: 'Chuyên nghiệp',
    featured: true,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
    accent: {
      name: 'emerald',
      btn: 'bg-emerald-600 hover:bg-emerald-700',
      ring: 'ring-emerald-500',
      text: 'text-emerald-500',
      bg: '#10b981',
    },
    sold: 1530,
    features: [
      'Hạn mức Ultra cao nhất từ Cursor',
      'Truy cập đầy đủ GPT, Claude, Gemini',
      'Agent & Background Agent tốc độ cao',
      'Bảo hành trọn gói suốt kỳ hạn',
    ],
    variants: [{ id: 'owner', label: 'Nạp chính chủ', price: 4990000 }],
  },
  {
    id: 'gpt-pro-5x',
    name: 'GPT Pro 5x',
    shortName: 'GPT 5x',
    desc: 'ChatGPT với hạn mức mở rộng gấp 5 lần, truy cập mô hình suy luận và Sora. Lựa chọn siêu tiết kiệm.',
    badge: 'Siêu hời',
    image: 'https://images.unsplash.com/photo-1676299081847-824916de030a?w=600&q=80',
    accent: {
      name: 'purple',
      btn: 'bg-purple-600 hover:bg-purple-700',
      ring: 'ring-purple-500',
      text: 'text-purple-500',
      bg: '#a855f7',
    },
    sold: 1975,
    features: [
      'Hạn mức sử dụng gấp 5 lần Plus',
      'Truy cập mô hình suy luận nâng cao',
      'Bao gồm Sora & Codex',
      'Hỗ trợ cài đặt và bảo hành 24/7',
    ],
    variants: [
      { id: 'owner', label: 'Nạp chính chủ', price: 1290000 },
      { id: 'ready', label: 'Tài khoản có sẵn', price: 990000 },
    ],
  },
  {
    id: 'gpt-pro-25x',
    name: 'GPT Pro 25x',
    shortName: 'GPT 25x',
    desc: 'Gói Pro đỉnh cao của OpenAI với hạn mức gần như không giới hạn. Flagship cho người dùng cường độ cao.',
    badge: 'Flagship',
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=600&q=80',
    accent: {
      name: 'indigo',
      btn: 'bg-indigo-600 hover:bg-indigo-700',
      ring: 'ring-indigo-500',
      text: 'text-indigo-500',
      bg: '#6366f1',
    },
    sold: 720,
    features: [
      'Hạn mức gần như không giới hạn',
      'Chế độ Pro suy luận sâu nhất',
      'Sora Pro, Codex & Deep Research mở rộng',
      'Ưu tiên tốc độ và bảo hành 1 đổi 1',
    ],
    variants: [
      { id: 'owner', label: 'Nạp chính chủ', price: 5490000 },
      { id: 'ready', label: 'Tài khoản có sẵn', price: 4990000 },
    ],
  },
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)
export const getVariant = (product, variantId) =>
  product?.variants.find((v) => v.id === variantId) || product?.variants[0]

export const formatVND = (vnd) => new Intl.NumberFormat('vi-VN').format(Math.round(vnd)) + '₫'
export const toUSD = (vnd) => Number((vnd / RATES.VND_PER_USD).toFixed(2))
export const toCNY = (vnd) => Number((vnd / RATES.VND_PER_CNY).toFixed(2))
export const formatUSD = (usd) => '$' + Number(usd).toFixed(2)
export const formatCNY = (cny) => '¥' + Number(cny).toFixed(2)

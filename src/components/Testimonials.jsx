import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Nguyễn Minh Quân',
    title: 'Senior Fullstack Engineer',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces&q=80',
    quote:
      'Mình nâng cấp gói Cursor Ultra chính chủ tại PaulQjizz, chuyển khoản QR xong chưa đầy 3 phút là kích hoạt thành công. Dùng liên tục cả tháng cực kỳ ổn định, tiết kiệm được rất nhiều thời gian code.',
  },
  {
    name: 'Trần Thảo Vy',
    title: 'Product Designer · SaaS',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces&q=80',
    quote:
      'Gói Gemini Ultra tích hợp luôn Google Workspace và 2TB lưu trữ quá tiện cho công việc thiết kế. Bạn hỗ trợ bên Telegram @mmjj55u phản hồi siêu nhanh và hướng dẫn rất tận tâm.',
  },
  {
    name: 'Lê Hoàng Nam',
    title: 'Tech Lead · FinTech',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces&q=80',
    quote:
      'Team mình mua sỉ 5 tài khoản Claude 20x thanh toán bằng USDT BEP20 cực gọn. Hạn mức dùng Claude Code thoải mái cho cả sprint mà giá tốt hơn nhiều so với đăng ký lẻ.',
  },
  {
    name: 'Phạm Khánh Linh',
    title: 'Content & Growth Strategist',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces&q=80',
    quote:
      'Đã gia hạn GPT Pro 5x lần thứ ba ở đây. Không bao giờ lo bị lỗi hay mất dữ liệu giữa chừng, chính sách bảo hành rõ ràng nên mình hoàn toàn yên tâm giới thiệu cho đồng nghiệp.',
  },
  {
    name: 'Đỗ Gia Bảo',
    title: 'AI Research Engineer',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces&q=80',
    quote:
      'Gói GPT Pro 25x với Deep Research giúp mình tổng hợp tài liệu nghiên cứu nhanh gấp nhiều lần. Giao diện đặt hàng rõ ràng, có mã giao dịch TRX và xác nhận biên lai chuyên nghiệp.',
  },
  {
    name: 'Vũ Ngọc Anh',
    title: 'Indie Hacker & Founder',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=faces&q=80',
    quote:
      'Mình dùng song song Claude 5x và Cursor từ PaulQjizz để build sản phẩm cá nhân. Hỗ trợ cả QR lẫn crypto nên dù đang ở nước ngoài vẫn thanh toán và nhận tài khoản trong nháy mắt.',
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#f8fafc] py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-100/80 text-purple-700 text-xs font-semibold uppercase tracking-wider mb-4">
            Đánh giá khách hàng
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
            Khách hàng nói gì về PaulQjizz
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Hàng nghìn lập trình viên, nhà sáng tạo và đội ngũ công nghệ đã tin
            tưởng lựa chọn dịch vụ nâng cấp AI của chúng tôi.
          </p>
        </div>

        {/* 3-column grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  loading="lazy"
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-purple-100 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 text-base truncate">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-500 truncate">
                    {item.title}
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-1 my-4"
                aria-label="Đánh giá 5 trên 5 sao"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-slate-600 text-[15px] leading-relaxed flex-1">
                &ldquo;{item.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

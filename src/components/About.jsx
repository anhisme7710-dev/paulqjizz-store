export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left column: Image over tilted purple-50 backdrop frame */}
        <div className="relative p-2 sm:p-3">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-purple-50 rounded-[2.5rem] -rotate-2"
          />
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop"
            alt="Đội ngũ công nghệ PaulQjizz"
            loading="lazy"
            className="relative z-10 h-[500px] w-full rounded-3xl shadow-2xl object-cover"
          />
        </div>

        {/* Right column: Copy & stats */}
        <div>
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold uppercase tracking-wider border border-purple-100 mb-5">
            Về chúng tôi
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
            Đồng hành cùng bạn khai phá sức mạnh AI đỉnh cao
          </h2>

          <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
            <p>
              PaulQjizz được xây dựng với sứ mệnh giúp lập trình viên, nhà sáng
              tạo nội dung và doanh nghiệp tại Việt Nam tiếp cận các công cụ AI
              hàng đầu thế giới như Gemini Ultra, Claude Max, Cursor Ultra và
              ChatGPT Pro với mức chi phí hợp lý và minh bạch nhất.
            </p>
            <p>
              Mỗi gói nâng cấp đều được kích hoạt nhanh chóng dưới 5 phút, bảo
              hành 1 đổi 1 trọn gói suốt kỳ hạn cùng đội ngũ kỹ thuật viên túc
              trực 24/7 trên Telegram để đảm bảo trải nghiệm của bạn luôn mượt
              mà không gián đoạn.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <div className="text-3xl sm:text-4xl font-bold text-purple-600 mb-1">
                2,500+
              </div>
              <div className="text-sm sm:text-base text-slate-600 font-medium">
                Người dùng hoạt động
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <div className="text-3xl sm:text-4xl font-bold text-purple-600 mb-1">
                6
              </div>
              <div className="text-sm sm:text-base text-slate-600 font-medium">
                Công cụ AI cao cấp
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

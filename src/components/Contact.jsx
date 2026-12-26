import { useState } from 'react'
import {
  CircleCheck,
  ExternalLink,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import { BRAND } from '../data/config.js'

const INITIAL_FORM = { name: '', contact: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [telegramLink, setTelegramLink] = useState('')

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Vui lòng nhập họ tên của bạn.'
    if (!form.contact.trim())
      nextErrors.contact = 'Vui lòng nhập Email hoặc tài khoản Telegram.'
    if (!form.message.trim())
      nextErrors.message = 'Vui lòng nhập nội dung cần hỗ trợ.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const text = [
      `Xin chào ${BRAND.name}, tôi cần hỗ trợ:`,
      `- Họ tên: ${form.name.trim()}`,
      `- Liên hệ: ${form.contact.trim()}`,
      `- Nội dung: ${form.message.trim()}`,
    ].join('\n')

    const url = `${BRAND.telegramUrl}?text=${encodeURIComponent(text)}`
    setTelegramLink(url)
    setSubmitted(true)
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setErrors({})
    setSubmitted(false)
    setTelegramLink('')
  }

  return (
    <section id="contact" className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left column */}
        <div>
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold uppercase tracking-wider border border-purple-100 mb-5">
            Liên hệ
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
            Có câu hỏi? Liên hệ ngay
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
            Đội ngũ PaulQjizz luôn túc trực 24/7 để tư vấn chọn gói AI tối ưu,
            hỗ trợ kỹ thuật và xử lý đơn hàng nhanh chóng nhất cho bạn.
          </p>

          {/* Amber wholesale box */}
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2.5 text-amber-900 font-bold text-lg mb-2">
              <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
              <span>Ưu đãi mua sỉ</span>
            </div>
            <p className="text-sm sm:text-[15px] text-amber-900/80 leading-relaxed">
              Doanh nghiệp, startup, đội ngũ dev hoặc đại lý đặt từ 3 tài khoản
              trở lên sẽ nhận mức chiết khấu đặc biệt lên đến 20% cùng chính
              sách hỗ trợ kỹ thuật ưu tiên riêng qua Telegram{' '}
              <a
                href={BRAND.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-950 underline underline-offset-4 hover:text-amber-700 transition-colors"
              >
                @{BRAND.telegram}
              </a>
              .
            </p>
          </div>

          {/* 2 Contact rows */}
          <div className="space-y-4">
            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-purple-200 hover:bg-purple-50/40 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-purple-600 group-hover:text-white">
                <Send className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Telegram (Phản hồi nhanh nhất)
                </div>
                <div className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors truncate">
                  @{BRAND.telegram}
                </div>
              </div>
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="group flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-purple-200 hover:bg-purple-50/40 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-purple-600 group-hover:text-white">
                <Mail className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Email hỗ trợ
                </div>
                <div className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors truncate">
                  {BRAND.email}
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Right column: Quick form */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-100">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                <CircleCheck className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Đã nhận thông tin!
              </h3>
              <p className="text-slate-600 text-sm sm:text-base max-w-sm mx-auto mb-7 leading-relaxed">
                Cảm ơn <span className="font-semibold">{form.name}</span>. Bạn
                có thể mở Telegram bên dưới để gửi tin nhắn soạn sẵn và nhận
                phản hồi ngay lập tức.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-colors shadow-lg shadow-purple-600/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Mở Telegram @{BRAND.telegram}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 font-semibold border border-slate-200 transition-colors"
                >
                  Gửi tin nhắn khác
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Gửi tin nhắn nhanh
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Điền thông tin bên dưới — chúng tôi sẽ phản hồi trong vòng 5
                  phút.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Họ tên
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Nguyễn Văn A"
                    className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-colors ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-purple-500'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Email / Telegram
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={form.contact}
                    onChange={handleChange('contact')}
                    placeholder="@username hoặc email@domain.com"
                    className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-colors ${
                      errors.contact
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-purple-500'
                    }`}
                  />
                  {errors.contact && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Nội dung
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Bạn đang quan tâm đến gói AI nào hoặc cần hỗ trợ gì?"
                    className={`w-full px-4 py-3.5 rounded-2xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-colors resize-none ${
                      errors.message
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-purple-500'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-purple-600/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Gửi tin nhắn</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

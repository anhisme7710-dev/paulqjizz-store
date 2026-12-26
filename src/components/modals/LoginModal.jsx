import { useCallback, useEffect, useState } from 'react'
import { AlertCircle, Bot, Eye, EyeOff, Lock, Mail, User, X } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { BRAND } from '../../data/config.js'
import { useBodyScrollLock, useEscapeKey } from './modalUtils.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginModal() {
  const { loginOpen, setLoginOpen, login } = useApp()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const resetForm = useCallback(() => {
    setUsername('')
    setEmail('')
    setPassword('')
    setShowPassword(false)
    setErrors({})
  }, [])

  const handleClose = useCallback(() => {
    resetForm()
    setLoginOpen(false)
  }, [resetForm, setLoginOpen])

  useEffect(() => {
    if (!loginOpen) {
      resetForm()
    }
  }, [loginOpen, resetForm])

  useBodyScrollLock(loginOpen)
  useEscapeKey(loginOpen, handleClose)

  if (!loginOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}
    const cleanUsername = username.trim()
    const cleanEmail = email.trim()

    if (!cleanUsername) {
      nextErrors.username = 'Vui lòng nhập tên người dùng.'
    }
    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      nextErrors.email = 'Vui lòng nhập địa chỉ email hợp lệ.'
    }
    if (!password.trim()) {
      nextErrors.password = 'Vui lòng nhập mật khẩu.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    // Never store password — only persist username and email
    login({ username: cleanUsername, email: cleanEmail })
    resetForm()
    setLoginOpen(false)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl relative max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Đóng"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto mb-3">
            <Bot className="w-6 h-6" />
          </div>
          <h2 id="login-modal-title" className="text-2xl font-bold text-slate-900">
            Đăng nhập {BRAND.name}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Đăng nhập nhanh để quản lý và đặt gói AI tiện lợi hơn
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Username */}
          <div className="space-y-1.5">
            <label
              htmlFor="login-username"
              className="block text-sm font-semibold text-slate-700"
            >
              Tên người dùng
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value)
                  if (errors.username) setErrors((prev) => ({ ...prev, username: undefined }))
                }}
                placeholder="Nhập tên của bạn"
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.username
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-200 focus:border-purple-500 focus:ring-purple-200'
                }`}
              />
            </div>
            {errors.username && (
              <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.username}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="login-email"
              className="block text-sm font-semibold text-slate-700"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                }}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-200 focus:border-purple-500 focus:ring-purple-200'
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="login-password"
              className="block text-sm font-semibold text-slate-700"
            >
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                }}
                placeholder="Nhập mật khẩu"
                className={`w-full pl-10 pr-11 py-3 rounded-2xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.password
                    ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/30'
                    : 'border-slate-200 focus:border-purple-500 focus:ring-purple-200'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-rose-600 flex items-center gap-1" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 mt-2 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm shadow-lg shadow-purple-600/25 transition-colors"
          >
            Tiếp tục
          </button>
        </form>
      </div>
    </div>
  )
}

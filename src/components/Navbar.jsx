import { useEffect, useRef, useState } from 'react'
import { Bot, Check, ChevronDown, CircleCheck, Earth, LogOut, Menu, X } from 'lucide-react'
import { BRAND } from '../data/config.js'
import { useApp } from '../context/AppContext.jsx'
import { scrollToId } from '../lib/scroll.js'
import { t } from '../i18n/vi.js'

const NAV_ITEMS = [
  { id: 'home', label: t.nav.home },
  { id: 'products', label: t.nav.products },
  { id: 'payment', label: t.nav.payment },
  { id: 'contact', label: t.nav.contact },
]

const LANGUAGES = [
  { code: 'VN', label: 'Tiếng Việt', active: true },
  { code: 'EN', label: 'English', active: false },
  { code: 'ZH', label: '中文', active: false },
]

export default function Navbar() {
  const { user, logout, setLoginOpen, setAdminOpen, openProductsModal } = useApp()

  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [hoveredNav, setHoveredNav] = useState(null)
  const [langOpen, setLangOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const logoClicksRef = useRef([])
  const logoScrollTimerRef = useRef(null)
  const langRef = useRef(null)
  const userMenuRef = useRef(null)

  // Scroll state & scroll-spy
  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)

      // Check if near bottom of document -> highlight contact
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 40
      if (atBottom && document.getElementById('contact')) {
        setActiveSection('contact')
        return
      }

      let current = 'home'
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 160) {
          current = item.id
        }
      }
      setActiveSection(current)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  // Close dropdowns on outside click / Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLangOpen(false)
        setUserMenuOpen(false)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Cleanup deferred logo scroll timer
  useEffect(() => {
    return () => {
      if (logoScrollTimerRef.current) clearTimeout(logoScrollTimerRef.current)
    }
  }, [])

  const handleLogoClick = () => {
    const now = Date.now()
    const recent = [...logoClicksRef.current.filter((ts) => now - ts <= 2500), now]
    logoClicksRef.current = recent

    if (logoScrollTimerRef.current) {
      clearTimeout(logoScrollTimerRef.current)
      logoScrollTimerRef.current = null
    }

    if (recent.length >= 5) {
      logoClicksRef.current = []
      setMobileMenuOpen(false)
      setAdminOpen(true)
      return
    }

    // Only scroll back to top on a deliberate single click so rapid 5-click admin unlock never shifts layout
    if (recent.length === 1 && window.scrollY > 20) {
      logoScrollTimerRef.current = setTimeout(() => {
        scrollToId('home')
        setActiveSection('home')
      }, 240)
    }
  }

  const handleNavClick = (id) => {
    setMobileMenuOpen(false)
    if (id === 'products') {
      openProductsModal('all')
      return
    }
    setActiveSection(id)
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      scrollToId(id)
    }
  }

  const displayName = user?.username || user?.name || user?.email || ''
  const avatarInitial = (displayName.trim()[0] || 'U').toUpperCase()

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-4 text-slate-900'
          : 'bg-transparent py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Left: Brand logo + 5-click secret admin trigger */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 group focus:outline-none select-none shrink-0"
            aria-label={BRAND.name}
          >
            <span className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center border border-white/15 shadow-md group-hover:scale-105 transition-transform duration-200">
              <Bot className="w-5 h-5 text-white" />
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className={`text-xl font-bold tracking-tight transition-colors ${
                  scrolled ? 'text-slate-900' : 'text-white'
                }`}
              >
                {BRAND.name}
              </span>
              <CircleCheck className="w-4 h-4 text-blue-500 shrink-0" />
            </span>
          </button>

          {/* Center: Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              const isHighlighted = isActive || hoveredNav === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onMouseLeave={() => setHoveredNav(null)}
                  className={`relative text-sm font-medium transition-all duration-200 py-1 ${
                    isHighlighted ? 'nav-glow' : ''
                  } ${
                    scrolled
                      ? isHighlighted
                        ? 'text-blue-600'
                        : 'text-slate-700 hover:text-blue-600'
                      : isHighlighted
                        ? 'text-white'
                        : 'text-slate-200/85 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full transition-colors ${
                        scrolled ? 'bg-blue-500' : 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.9)]'
                      }`}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Right: Language pill + Auth / Avatar + Mobile menu toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Language dropdown pill (desktop & sm+) */}
            <div ref={langRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  scrolled
                    ? 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200/80'
                    : 'bg-white/10 border border-white/20 text-white hover:bg-white/20 backdrop-blur-md'
                }`}
              >
                <Earth className="w-3.5 h-3.5" />
                <span>VN</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {langOpen && (
                <div
                  role="listbox"
                  className="absolute right-0 mt-2 w-48 rounded-2xl bg-white text-slate-900 shadow-xl border border-slate-100 py-1.5 z-50 overflow-hidden"
                >
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      disabled={!lang.active}
                      onClick={() => {
                        if (lang.active) setLangOpen(false)
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium transition-colors ${
                        lang.active
                          ? 'bg-purple-50 text-purple-700 cursor-pointer'
                          : 'text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-bold">{lang.code}</span>
                        <span>{lang.label}</span>
                      </span>
                      {lang.active ? (
                        <Check className="w-3.5 h-3.5 text-purple-600" />
                      ) : (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
                          Sắp ra mắt
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth button or logged-in user avatar chip */}
            {user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((o) => !o)}
                  aria-expanded={userMenuOpen}
                  className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border transition-all duration-200 ${
                    scrolled
                      ? 'bg-slate-100 border-slate-200 text-slate-900 hover:bg-slate-200/70'
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-md'
                  }`}
                >
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                    {avatarInitial}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold max-w-[90px] sm:max-w-[120px] truncate">
                    {displayName}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                      userMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white text-slate-900 shadow-xl border border-slate-100 py-2 z-50">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-900 truncate">{displayName}</p>
                      {user.email && (
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false)
                        logout()
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t.nav.logout}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setLoginOpen(true)}
                className="px-4 sm:px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold shadow-md shadow-purple-600/25 transition-all duration-200 active:scale-[0.98]"
              >
                {t.nav.login}
              </button>
            )}

            {/* Mobile hamburger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-slate-800 hover:bg-slate-100'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden mt-4 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl transition-all ${
              scrolled
                ? 'bg-white/95 border-slate-200 text-slate-900'
                : 'bg-[#121528]/95 border-white/15 text-white'
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive ? 'nav-glow' : ''
                    } ${
                      scrolled
                        ? isActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-slate-700 hover:bg-slate-100'
                        : isActive
                          ? 'bg-white/10 text-white'
                          : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

            {/* Mobile language indicator */}
            <div
              className={`mt-3 pt-3 border-t flex items-center justify-between px-2 ${
                scrolled ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium opacity-80">
                <Earth className="w-3.5 h-3.5" />
                <span>Tiếng Việt (VN)</span>
              </span>
              <span className="text-[11px] opacity-60">EN / ZH: Sắp ra mắt</span>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

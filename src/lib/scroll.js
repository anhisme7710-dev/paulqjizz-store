export const NAV_OFFSET = 80

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  window.scrollTo({ top, behavior: 'smooth' })
}

export function flashProduct(productId) {
  const el = document.getElementById(`product-${productId}`)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el.classList.remove('flash-glow-active')
  void el.offsetWidth // restart animation
  el.classList.add('flash-glow-active')
  setTimeout(() => el.classList.remove('flash-glow-active'), 2500)
}

import { useEffect } from 'react'
import { BRAND, RATES } from '../../data/config.js'
import { formatCNY, formatUSD, formatVND, toCNY } from '../../data/products.js'

export function useBodyScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [active])
}

export function useEscapeKey(active, onEscape) {
  useEffect(() => {
    if (!active) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEscape()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [active, onEscape])
}

export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

const ACCEPTED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png'])

export function isAcceptedReceiptFile(file) {
  if (!file) return false
  if (ACCEPTED_MIME_TYPES.has(file.type)) return true
  const lower = (file.name || '').toLowerCase()
  return lower.endsWith('.jpg') || lower.endsWith('.jpeg') || lower.endsWith('.png')
}

export function compressReceiptImage(file, maxDimension = 800, quality = 0.8) {
  return new Promise((resolve, reject) => {
    if (!isAcceptedReceiptFile(file)) {
      reject(new Error('Chỉ hỗ trợ định dạng ảnh JPG hoặc PNG.'))
      return
    }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh. Vui lòng thử lại.'))
    reader.onload = () => {
      const originalDataUrl = reader.result
      if (typeof originalDataUrl !== 'string') {
        reject(new Error('Dữ liệu ảnh không hợp lệ.'))
        return
      }
      const img = new Image()
      img.onerror = () => reject(new Error('Tệp ảnh bị lỗi hoặc không hợp lệ.'))
      img.onload = () => {
        try {
          const origW = Math.max(1, img.naturalWidth || img.width || 1)
          const origH = Math.max(1, img.naturalHeight || img.height || 1)
          let targetW = origW
          let targetH = origH

          if (origW > maxDimension || origH > maxDimension) {
            const scale = Math.min(maxDimension / origW, maxDimension / origH)
            targetW = Math.max(1, Math.round(origW * scale))
            targetH = Math.max(1, Math.round(origH * scale))
          }

          const canvas = document.createElement('canvas')
          canvas.width = targetW
          canvas.height = targetH
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            resolve(originalDataUrl)
            return
          }
          // Fill white background so transparent PNGs convert cleanly to JPEG
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, targetW, targetH)
          ctx.drawImage(img, 0, 0, targetW, targetH)
          const compressed = canvas.toDataURL('image/jpeg', quality)
          resolve(compressed)
        } catch {
          resolve(originalDataUrl)
        }
      }
      img.src = originalDataUrl
    }
    reader.readAsDataURL(file)
  })
}

export function buildTelegramConfirmUrl(order) {
  const methodLabel =
    order.method === 'crypto'
      ? `USDT (${order.network || 'BEP20'})`
      : 'QR / Alipay / Bank'

  const totalLabel =
    order.currency === 'USD'
      ? `${formatUSD(order.total)} USDT`
      : `${formatVND(order.total)} (≈ ${formatCNY(toCNY(order.total))})`

  const lines = [
    `Xin chào ${BRAND.name}, tôi vừa đặt hàng và đã thanh toán:`,
    `- Mã đơn: ${order.id}`,
    `- Sản phẩm: ${order.productName}`,
    `- Biến thể: ${order.variantLabel}`,
    `- Số lượng: ${order.qty}`,
    `- Phương thức: ${methodLabel}`,
    ...(order.coupon ? [`- Mã giảm giá: ${order.coupon}`] : []),
    `- Tổng tiền: ${totalLabel}`,
    `- Liên hệ: ${order.contact}`,
    `Nhờ shop kiểm tra và kích hoạt giúp tôi!`,
  ]

  return `${BRAND.telegramUrl}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function getOrderVndTotal(order) {
  if (typeof order?.totalVnd === 'number' && Number.isFinite(order.totalVnd)) {
    return order.totalVnd
  }
  if (order?.currency === 'USD') {
    return Math.round(Number(order.total || 0) * RATES.VND_PER_USD)
  }
  return Math.round(Number(order?.total || 0))
}

export function formatOrderDate(iso) {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

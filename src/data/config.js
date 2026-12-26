export const BRAND = {
  name: 'PaulQjizz',
  telegram: 'mmjj55u',
  telegramUrl: 'https://t.me/mmjj55u',
  email: 'support@paulqjizz.com',
}

export const WALLETS = [
  { network: 'TRC20', chain: 'TRON (TRC20)', token: 'USDT', address: 'TJTGLqJehYJiQEgj7QBKkA6dvUMEStvjAM' },
  { network: 'BEP20', chain: 'BSC (BEP20)', token: 'USDT', address: '0xa43AA7778C753E49465A116C8AA4b0e33a45f474' },
  { network: 'ERC20', chain: 'Ethereum (ERC20)', token: 'USDT', address: '0xa43AA7778C753E49465A116C8AA4b0e33a45f474' },
]
export const DEFAULT_WALLET = 'BEP20'

export const RATES = { VND_PER_USD: 25500, VND_PER_CNY: 3500 }

export const ADMIN_PASSWORD = 'admin123'

/** code -> discount fraction */
export const COUPONS = { PQ10: 0.1, PAULQ15: 0.15 }

export const QR_PAYLOAD = 'PaulQjizz - Lien he Telegram @mmjj55u de nhan thong tin chuyen khoan'
/** Set to an image URL to show a real QR image instead of the generated QR_PAYLOAD code. */
export const QR_IMAGE = null

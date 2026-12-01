/** Sitewide contact + SEO constants. Replace TODO placeholders before launch. */
export const SITE_URL = 'https://www.maunadigital.com'
export const SITE_NAME = 'Mauna Digital'
export const FOUNDER_NAME = 'Ian Sabado'
export const EMAIL = 'ian@maunadigital.com'
export const EMAIL_HREF = `mailto:${EMAIL}`

/**
 * Public Web3Forms key for the contact form. This is safe in client code:
 * it only accepts submissions, and it is the key tied to the inbox we want.
 * An optional VITE_WEB3FORMS_ACCESS_KEY can override it locally.
 */
export const WEB3FORMS_ACCESS_KEY = '0e793235-2397-45ae-9bef-255d6847fd16'

export const PHONE_DISPLAY = '(619) 738-1203'
export const PHONE_TEL = 'tel:+16197381203'
/** E.164 for schema / structured data */
export const PHONE_E164 = '+16197381203'

export const INSTAGRAM_URL = 'https://www.instagram.com/ianexplainstech/'
export const GBP_URL = 'https://share.google/CQq4TOjkP2He78lAy'

export const OG_IMAGE = `${SITE_URL}/mauna-digital-logo-blue1.png`
export const OG_IMAGE_ALT = 'Mauna Digital logo'
export const PRICE_RANGE = '$$'
export const LOCALITY = 'San Diego, CA'

export const PRERENDER_ROUTES = [
  '/',
  '/pricing',
  '/website-fixes',
  '/platform-help',
  '/work',
  '/faq',
] as const

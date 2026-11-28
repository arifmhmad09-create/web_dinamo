import { SITE, WHATSAPP_MESSAGE } from '../data/site'

export const waLink = (msg = WHATSAPP_MESSAGE) =>
  `https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`

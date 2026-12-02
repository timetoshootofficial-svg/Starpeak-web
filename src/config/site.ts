/**
 * Site-wide settings. Replace every value in [square brackets] with your
 * real details before going live. Nothing here is a secret.
 */
export const SITE = {
  name: 'STARPEAK Media',
  shortName: 'STARPEAK',
  tagline: 'AI Advertising Agency',
  description:
    'STARPEAK Media is an AI advertising agency. We turn brand stories into cinematic AI ad films, in less time and within a smaller budget.',
  /** Public URL of the site. NEXT_PUBLIC_SITE_URL can override it (e.g. for a preview domain). */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.starpeakmedia.com').replace(/\/$/, ''),
  year: new Date().getFullYear(),

  contact: {
    /** Shown on the site. Leave the brackets until you have a real address. */
    email: 'starpeakm@gmail.com',
    instagramHandle: '@starpeakmedia',
    /** Full Instagram URL. Leave empty to show the handle as plain text. */
    instagramUrl: 'https://www.instagram.com/starpeakmedia',
    /**
     * WhatsApp number with country code, digits only, e.g. '919876543210'.
     * The consultation form opens a WhatsApp chat with this number.
     */
    whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917448326503').replace(/\D/g, ''),
  },

  /** Used on the Privacy Policy and Terms pages. */
  legal: {
    entityName: '[Legal business name]',
    address: '[Registered business address]',
    jurisdiction: '[City], India',
    privacyEmail: 'starpeakm@gmail.com',
    lastUpdated: '26 November 2026',
  },
} as const

export const NAV_LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
] as const

/** True while a value still holds a [placeholder]. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith('[') && value.endsWith(']')
}

/** A wa.me link that opens a chat with STARPEAK, optionally with a pre-filled message. */
export function whatsappLink(message = ''): string {
  const n = SITE.contact.whatsappNumber
  if (!n) return ''
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

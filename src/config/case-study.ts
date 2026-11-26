/**
 * "From Film to Leads" case study (the section that used to be Selected Work).
 *
 * Flow on the page:  [16:9 film]  →  [phone showing Instagram insights]  →  [leads]
 *
 * Replace every value in [square brackets] with real numbers from your
 * Instagram insights and enquiry records. Never put estimated or made-up numbers here.
 *
 * Proof image: a 9:16 screenshot (1080 × 1920 px, PNG or JPG) of the post's
 * Instagram insights. Save it as /public/case-study/instagram-insights.png
 * (or change `proof.image` below). Leave `image` empty to show a placeholder.
 */
export const CASE_STUDY = {
  eyebrow: 'Case Study',
  title: 'From Film to Leads.',
  intro: 'One AI ad film, posted on Instagram. Here is how far it travelled, and what it brought back.',

  film: {
    id: 'case-film',
    title: 'Your Photos Are Still Breathing',
    category: 'Brand Story Film',
    description: '',
    videoUrl: 'https://vimeo.com/share/261068ba-f022-4b38-8cf8-19fad7dbb053',
    placeholder: false,
  },

  proof: {
    /** Path under /public, e.g. '/case-study/instagram-insights.png'. Empty = placeholder. */
    image: '/case-study/instagram-insights.jpg',
    imageAlt: 'Instagram Reel insights for the film: 353,958 views, 320,258 viewers, 48.6K likes, 1.2K shares and 2.9K saves',
    label: 'Instagram',
    /** Headline numbers, copied exactly from the insights screenshot. */
    stats: [
      { label: 'Views', value: '353,958' },
      { label: 'Viewers', value: '320,258' },
      { label: 'Likes', value: '48.6K' },
      { label: 'Shares', value: '1.2K' },
    ],
  },

  leads: {
    label: 'Leads',
    /** The number keeps counting 1 → counterMax, then starts again from 1. */
    counterMax: 50,
    /** Milliseconds between numbers (700 = slow and steady). */
    counterStepMs: 700,
    detail: 'enquiries from this film',
    /** Optional, e.g. 'in 30 days'. Leave empty to hide. */
    period: '',
  },

  /** Kept on purpose: results depend on many factors and are not guaranteed. */
  disclaimer: 'Results from one campaign. Every brand is different; results depend on the offer, audience and execution.',
} as const

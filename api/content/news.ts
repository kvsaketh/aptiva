/**
 * Company news. Kept apart from the Insights library in articles.ts because that
 * library's house rule (no client names) does not apply to announcements like these.
 */
import type { ScheduledArticle } from './articles'

export const news: ScheduledArticle[] = [
  {
    slug: 'aptiva-recognised-by-etisalat',
    title: 'Etisalat recognises Aptiva Technologies as a valued partner',
    excerpt:
      'Etisalat recognised Aptiva Technologies as a valued partner at its 2026 Annual Partner Recognition Ceremony, held under the theme Built Together.',
    category: 'News',
    tags: ['News', 'Partnership', 'Etisalat'],
    readTime: '1 min read',
    author: 'Aptiva Technologies',
    cover: '/news/etisalat-recognition-1.jpg',
    coverAlt: 'Four people stand with a trophy on stage beneath the words “Aptiva Technologies”.',
    coverCaption: 'Aptiva Technologies receives partner recognition at the Etisalat Annual Partner Recognition Ceremony 2026.',
    publishAt: '2026-12-09T08:00:00+04:00',
    body: [
      { p: 'Etisalat recognised Aptiva Technologies as one of its valued partners at the Etisalat Annual Partner Recognition Ceremony 2026. The ceremony took place on 12 November 2026 at Hilton Abu Dhabi Yas Island under the theme “Built Together”.' },
      { p: 'For us, “Built Together” describes the day-to-day work that sustains a partnership. It means listening carefully, following through on commitments and staying in close contact as priorities change. That’s the work this recognition celebrates.' },
      { img: {
        src: '/news/etisalat-recognition-2.jpg',
        alt: 'A close view of the trophy being handed over during the recognition ceremony.',
      } },
      { p: 'We’re grateful to Etisalat for the confidence it has placed in Aptiva and for the opportunity to work together over the years. We also want to thank the teams on both sides. Their care and commitment have shaped the relationship and made this recognition especially meaningful to us.' },
      { img: {
        src: '/news/etisalat-recognition-3.jpg',
        alt: 'A representative holds the trophy as others stand alongside him on stage.',
      } },
      { p: 'We look forward to building on that trust and continuing to work together as enterprise technology needs evolve. Thank you, Etisalat, for the recognition and for the partnership behind it.' },
    ],
  },
]

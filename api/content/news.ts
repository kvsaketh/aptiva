/**
 * Company news. Kept apart from the Insights library in articles.ts because that
 * library's house rule (no client names) does not apply to announcements like these.
 */
import type { ScheduledArticle } from './articles'

export const news: ScheduledArticle[] = [
  {
    slug: 'aptiva-recognised-by-uipath',
    title: 'Aptiva Technologies Recognised by UiPath for Accelerating Innovation in Telecommunications',
    excerpt:
      'Aptiva Technologies has been recognised by UiPath for Accelerating Innovation in Telecommunications, with a Partner Recognition award presented at GITEX Global.',
    category: 'News',
    tags: ['News', 'Partnership', 'UiPath'],
    readTime: '2 min read',
    author: 'Aptiva Technologies',
    cover: '/news/uipath-recognition-cover.jpg',
    coverAlt: 'The UiPath Partner Recognition award for Accelerating Innovation in Telecommunications, beside photos of the Aptiva Technologies and UiPath teams at GITEX Global.',
    coverCaption: 'UiPath Partner Recognition for Accelerating Innovation in Telecommunications, presented at GITEX Global.',
    publishAt: '2026-12-11T16:00:00+05:30',
    body: [
      { p: 'We are delighted to share that Aptiva Technologies has been recognised by UiPath for **Accelerating Innovation in Telecommunications**, with a Partner Recognition award presented at GITEX Global.' },
      { p: 'It was a proud moment for our team as Bader received the award in the presence of colleagues from both UiPath and Aptiva Technologies, celebrating our shared commitment to innovation, collaboration and customer success.' },
      { img: {
        src: '/news/uipath-recognition-1.jpg',
        alt: 'UiPath and Aptiva Technologies colleagues stand with the Partner Recognition award in front of a UiPath, Aptiva Technologies and GITEX Global screen.',
      } },
      { img: {
        src: '/news/uipath-recognition-2.jpg',
        alt: 'Two men hold the UiPath Partner Recognition certificate, Accelerating Innovation in Telecommunications, at the Aptiva Technologies stand.',
      } },
      { p: 'The telecommunications industry is undergoing a significant transformation. As organisations navigate increasingly complex operations, evolving customer expectations and growing volumes of information, intelligent automation and artificial intelligence are becoming integral to how businesses operate and grow.' },
      { p: 'At Aptiva Technologies, our focus has always been on understanding these challenges and working closely with our customers to address them through practical, meaningful technology solutions. Our collaboration with UiPath brings together automation capabilities, enterprise expertise and a shared vision for helping organisations work smarter and operate more efficiently.' },
      { p: 'This recognition is particularly meaningful to us because it reflects the collective efforts of our teams, the confidence our customers place in us and the strength of our partnership with UiPath.' },
      { img: {
        src: '/news/uipath-recognition-3.jpg',
        alt: 'Recognised by UiPath: a collage of the award presentation, the certificate and the team at GITEX Global.',
      } },
      { p: 'We sincerely thank the UiPath team for this recognition and their continued collaboration. We also extend our appreciation to our colleagues and customers, whose trust, dedication and support make milestones like these possible.' },
      { p: 'As we continue to strengthen our capabilities across intelligent automation, agentic automation and enterprise AI, we look forward to creating further opportunities for innovation and delivering lasting value to our customers.' },
      { img: {
        src: '/news/uipath-recognition-4.jpg',
        alt: 'Recognised by UiPath, presented at GITEX Global: Aptiva Technologies award collage.',
      } },
      { p: 'A proud milestone for everyone at Aptiva Technologies, and another step forward in our journey together.' },
    ],
  },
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

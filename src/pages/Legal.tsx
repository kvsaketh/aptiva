import { useEffect } from 'react'
import PageHeader from '@/components/layout/PageHeader'

/* Privacy Policy and Terms of Service. Written to match what the site actually
   does: no analytics or ad trackers; the contact/event form is the only place
   visitor data is collected. Update `updated` whenever the text changes. */

type Section = { h: string; p: (string | string[])[] }
type Doc = { label: string; title: string; subtitle: string; updated: string; sections: Section[] }

const CONTACT = 'info@aptivacorp.ae'

const privacy: Doc = {
  label: 'Legal',
  title: 'Privacy Policy',
  subtitle: 'What we collect through this website, why, and the choices you have.',
  updated: '12 December 2026',
  sections: [
    { h: 'Who we are', p: [
      `This website, aptivatechnologies.com, is operated by Aptiva Technologies ("Aptiva", "we", "us"), with offices at Suite 504, Platinum Business Centre, Al Nahda 2, Dubai, UAE and A4-332, Al Hamra Industrial Zone FZ, P.O. Box 82264, Ras Al Khaimah, UAE. For any privacy question, email ${CONTACT}.`,
    ] },
    { h: 'What we collect', p: [
      'You can browse this website without telling us who you are. We collect personal information only when you choose to send it to us:',
      [
        'Contact and event forms: your name, email address and message, plus your company, phone number and area of interest if you add them, and the event you registered for.',
        'Staff sign-in: if you are an Aptiva team member, the email address and account details used to sign in to the site administration area.',
      ],
      'Like any web server, ours records technical details of each request, such as IP address, browser type, the page requested and the time. These logs are used to keep the site secure and working, and are deleted on a rolling basis.',
    ] },
    { h: 'Cookies and tracking', p: [
      'We do not use analytics, advertising or social-media tracking cookies, and we do not build visitor profiles. The administration area stores a small preference in your browser for signed-in staff only.',
      'Pages load fonts from Google Fonts, and event videos are embedded with YouTube’s privacy-enhanced mode (youtube-nocookie.com). These providers receive your IP address when your browser fetches their content, under their own privacy policies.',
    ] },
    { h: 'How we use your information', p: [
      [
        'To reply to your enquiry and arrange meetings, proposals or event attendance you asked about.',
        'To keep a record of our correspondence with you.',
        'To protect the website against abuse, spam and security threats.',
      ],
      'We do not sell your personal information, and we do not use it for automated decision-making. We will only send you marketing messages if you have asked for them, and you can opt out at any time.',
    ] },
    { h: 'Who we share it with', p: [
      'Your information is handled by Aptiva staff who need it to respond to you, and by service providers that run parts of the website for us under contract:',
      [
        'Oracle Cloud Infrastructure: hosting, database and file storage.',
        'Microsoft 365: delivery of enquiry notifications to our team by email.',
        'Google Firebase: sign-in for Aptiva staff (not used for visitors).',
        'Cloudflare: domain name and content delivery services, where used.',
      ],
      'We may also disclose information where the law requires it, or to protect our rights, our users or the public.',
    ] },
    { h: 'Where your data is stored', p: [
      'Our hosting provider stores website data in its data centres, which may be outside the United Arab Emirates (currently in India). Where data is transferred internationally, we rely on the provider’s contractual and security commitments to protect it.',
    ] },
    { h: 'How long we keep it', p: [
      'We keep enquiries for as long as needed to respond and to maintain a business relationship, and then for up to three years unless the law requires longer. You can ask us to delete your enquiry sooner.',
    ] },
    { h: 'Security', p: [
      'The site is served only over HTTPS, the database connection is encrypted, and administrative access is restricted to authorised staff. No method of transmission or storage is completely secure, but we work to protect your information and review our safeguards regularly.',
    ] },
    { h: 'Your rights', p: [
      'Subject to applicable law, including the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), you can ask to access, correct or delete the personal information we hold about you, object to or restrict its use, or withdraw consent you have given. Email us at ' + CONTACT + ' and we will respond within 30 days.',
    ] },
    { h: 'Children', p: [
      'This website is intended for business users and is not directed at children under 18. We do not knowingly collect their personal information.',
    ] },
    { h: 'Changes to this policy', p: [
      'We may update this policy from time to time. The date at the top of this page shows when it was last changed.',
    ] },
  ],
}

const terms: Doc = {
  label: 'Legal',
  title: 'Terms of Service',
  subtitle: 'The terms that apply when you use aptivatechnologies.com.',
  updated: '12 December 2026',
  sections: [
    { h: 'About these terms', p: [
      `These terms govern your use of aptivatechnologies.com (the "website"), operated by Aptiva Technologies ("Aptiva", "we", "us"). By using the website you agree to them. If you do not agree, please do not use the website. Questions: ${CONTACT}.`,
    ] },
    { h: 'Use of the website', p: [
      'You may use the website to learn about Aptiva and to contact us. You agree not to:',
      [
        'Use it for any unlawful purpose or in breach of these terms.',
        'Attempt to gain unauthorised access to the website, its servers or related systems, or interfere with their operation.',
        'Send spam, malicious code, or false or misleading information through our forms.',
        'Copy, scrape or republish substantial parts of the website without our written permission.',
      ],
    ] },
    { h: 'Information on the website', p: [
      'Content on the website is provided for general information about our company and services. It does not form an offer, contract or professional advice. Specific services are provided only under a separate written agreement with Aptiva, whose terms will apply to that engagement.',
      'We work to keep the website accurate and current, but we do not guarantee that all content is complete, up to date or free of errors.',
    ] },
    { h: 'Intellectual property', p: [
      'The website and its content, including text, graphics, designs and the Aptiva name and logo, belong to Aptiva or its licensors and are protected by intellectual property laws.',
      'Names and logos of clients, partners and other companies shown on the website are trademarks of their respective owners. They appear to identify those organisations, and their display does not imply endorsement beyond the relationship described.',
    ] },
    { h: 'Links to other websites', p: [
      'The website may link to websites run by others. We are not responsible for their content, availability or privacy practices.',
    ] },
    { h: 'Availability', p: [
      'We aim to keep the website available, but we may suspend, change or withdraw any part of it at any time without notice, and we are not liable if it is unavailable for any period.',
    ] },
    { h: 'Limitation of liability', p: [
      'To the fullest extent permitted by law, the website is provided "as is", and Aptiva is not liable for any indirect, incidental or consequential loss, or for any loss of profit, revenue, data or business opportunity, arising from your use of, or inability to use, the website. Nothing in these terms limits liability that cannot be limited under applicable law.',
    ] },
    { h: 'Privacy', p: [
      'Our Privacy Policy explains how we handle personal information you send us through the website.',
    ] },
    { h: 'Governing law', p: [
      'These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai, and the courts of Dubai have jurisdiction over any dispute arising from them.',
    ] },
    { h: 'Changes to these terms', p: [
      'We may update these terms from time to time. The date at the top of this page shows when they were last changed. Continued use of the website after a change means you accept the updated terms.',
    ] },
  ],
}

export default function Legal({ doc }: { doc: 'privacy' | 'terms' }) {
  const d = doc === 'privacy' ? privacy : terms
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [doc])

  return (
    <div>
      <PageHeader label={d.label} title={d.title} subtitle={d.subtitle} crumbs={[{ label: 'Home', href: '#/' }, { label: d.title }]} />
      <section className="surface-ink-flat relative">
        <div className="container-xl section-y">
          <div className="mx-auto max-w-3xl">
            <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Last updated {d.updated}</p>
            {d.sections.map((s, i) => (
              <div key={s.h} className="mb-12">
                <h2 className="mb-4 font-display text-[22px] font-semibold text-white">
                  <span className="mr-3 font-mono text-[12px] text-brand-red">{String(i + 1).padStart(2, '0')}</span>{s.h}
                </h2>
                {s.p.map((b, j) => Array.isArray(b) ? (
                  <ul key={j} className="mb-5 list-disc space-y-2 pl-5 text-[16px] leading-[1.75] text-white/70 marker:text-brand-red">
                    {b.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                ) : (
                  <p key={j} className="mb-5 text-[16px] leading-[1.75] text-white/70">
                    {doc === 'terms' && s.h === 'Privacy'
                      ? <>Our <a href="#/privacy" className="text-white underline decoration-brand-red/60 underline-offset-4 hover:decoration-brand-red">Privacy Policy</a> explains how we handle personal information you send us through the website.</>
                      : b}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

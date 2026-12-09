import { useParams } from 'react-router-dom'
import CTASection from '@/components/kit/CTASection'
import { Aurora, GridBackdrop, Grain } from '@/components/motion/Atmosphere'
import { IconArrowRight } from '@/components/Icons'
import { trpc } from '@/providers/trpc'
import { eventHref, events } from '@/data/events'
import PageLoader from '@/components/PageLoader'
import NotFound from './NotFound'

// **bold** inside article text
const rich = (s: string) => s.split('**').map((t, i) => (i % 2 ? <strong key={i} className="font-semibold text-white">{t}</strong> : t))

export default function ArticleDetail() {
  const { slug = '' } = useParams()
  // The server returns NOT_FOUND until the article's publish time, so early links show a 404.
  const { data: a, isLoading, error } = trpc.content.article.useQuery({ slug }, { retry: false })
  if (isLoading) return <PageLoader />
  if (error || !a) return <NotFound />

  const event = events.find((e) => e.id === a.eventId)
  const date = new Date(a.publishAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div>
      <section className="surface-ink-raised grain relative overflow-hidden pb-14 pt-36 md:pt-40">
        <Aurora />
        <GridBackdrop />
        <Grain />
        <div className="container-xl relative z-10 max-w-4xl">
          <nav className="mb-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
            <a href="#/" className="hover:text-white">Home</a><span className="text-brand-red">/</span>
            <a href="#/insights" className="hover:text-white">Insights</a>
          </nav>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            <span className="bg-brand-red/15 px-2.5 py-1 text-brand-red">{a.category}</span>
            <span>{date}</span><span className="text-white/30">·</span><span>{a.readTime}</span>
          </div>
          <h1 className="mt-6 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white text-balance">{a.title}</h1>
          <p className="mt-5 text-[17px] leading-relaxed text-white/70">{a.excerpt}</p>
          <p className="mt-6 text-[13px] text-white/50">{a.author}</p>
        </div>
      </section>

      <article className="surface-ink-flat relative">
        {/* The cover is shown whole, never cropped or dimmed, so photos and their text stay readable. */}
        <figure className="container-xl max-w-4xl pt-10 md:pt-14">
          <img src={a.cover} alt={a.coverAlt ?? ''} className="h-auto w-full" />
          {a.coverCaption && <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">{a.coverCaption}</figcaption>}
        </figure>
        <div className="container-xl section-y-sm max-w-3xl">
          {a.body.map((b, i) =>
            'h' in b ? <h2 key={i} className="mb-4 mt-12 font-display text-[clamp(22px,2.2vw,28px)] font-semibold text-white first:mt-0">{b.h}</h2>
            : 'p' in b ? <p key={i} className="mb-5 text-[17px] leading-[1.75] text-white/75">{rich(b.p)}</p>
            : 'ul' in b ? <ul key={i} className="mb-6 space-y-2.5 pl-5 text-[16.5px] leading-relaxed text-white/75 marker:text-brand-red [list-style:disc]">{b.ul.map((li) => <li key={li}>{rich(li)}</li>)}</ul>
            : 'ol' in b ? <ol key={i} className="mb-6 space-y-2.5 pl-5 text-[16.5px] leading-relaxed text-white/75 marker:font-mono marker:text-brand-red [list-style:decimal]">{b.ol.map((li) => <li key={li}>{rich(li)}</li>)}</ol>
            : 'table' in b ? (
              <div key={i} className="mb-8 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-relaxed text-white/75">
                  <thead><tr>{b.table.head.map((c) => <th key={c} scope="col" className="border-b border-white/20 px-3 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white">{c}</th>)}</tr></thead>
                  <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => j === 0 ? <th key={j} scope="row" className="border-b border-white/10 px-3 py-3 align-top font-semibold text-white">{c}</th> : <td key={j} className="border-b border-white/10 px-3 py-3 align-top">{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )
            : 'takeaways' in b ? (
              <aside key={i} className="mb-10 border-l-2 border-brand-red bg-white/[0.04] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-red">Key takeaways</p>
                <ul className="mt-4 space-y-2.5 pl-5 text-[16px] leading-relaxed text-white/85 marker:text-brand-red [list-style:disc]">{b.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
              </aside>
            )
            : 'img' in b ? (
              <figure key={i} className="my-10">
                <img src={b.img.src} alt={b.img.alt} loading="lazy" className="h-auto w-full" />
                {b.img.caption && <figcaption className="mt-3 text-[13px] leading-relaxed text-white/50">{b.img.caption}</figcaption>}
              </figure>
            )
            : <blockquote key={i} className="my-10 border-l-2 border-brand-red pl-6 font-display text-[clamp(20px,2vw,26px)] leading-snug text-white">{b.quote}</blockquote>
          )}

          <div className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {a.tags.map((t) => <span key={t} className="border border-white/12 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55">{t}</span>)}
          </div>

          {event && (
            <a href={eventHref(event)} className="group mt-10 flex items-center justify-between gap-4 border border-brand-blue/40 bg-white/[0.03] p-6 hover:bg-white/[0.06]">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7fb0ff]">Related event</p>
                <p className="mt-1 font-display text-[18px] font-semibold text-white">{event.name}</p>
                <p className="text-[13px] text-white/55">{event.dateLabel} · {event.venue}, {event.city}</p>
              </div>
              <IconArrowRight className="h-5 w-5 shrink-0 text-brand-red transition-transform group-hover:translate-x-1" />
            </a>
          )}
        </div>
      </article>

      <CTASection
        eyebrow="Talk to our team"
        title={<>From perspective to <span className="text-gradient-brand">production.</span></>}
        body="When you're ready to turn an idea into a delivered outcome, our architects are ready to help."
        primary={{ label: 'Talk to an expert', href: '#/contact' }}
        secondary={{ label: 'More insights', href: '#/insights' }}
      />
    </div>
  )
}

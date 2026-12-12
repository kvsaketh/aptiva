import { trpc } from '@/providers/trpc'
import { clients as staticClients, brand as resolveBrand, type Brand } from '@/data/brands'
import BrandMark from './BrandMark'

function Row({ items, reverse }: { items: Brand[]; reverse?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <div
      className="flex w-max items-center gap-3 py-1.5 marquee-pause"
      style={{ animation: `marquee ${reverse ? 46 : 40}s linear infinite ${reverse ? 'reverse' : ''}` }}
    >
      {doubled.map((b, i) => (
        <div key={`${b.slug}-${i}`} className="shrink-0">
          <BrandMark brand={b} size="sm" />
        </div>
      ))}
    </div>
  )
}

export default function ClientLogosMarquee() {
  const { data } = trpc.media.clientLogo.list.useQuery()
  // Prefer DB clients (matched to fetched marks by slug/name) else the static roster.
  const list: Brand[] = data && data.length > 0
    ? data.map((c) => {
        const slug = c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        const r = resolveBrand(slug)
        return r.file ? r : { slug, name: c.name, file: null, domain: '' }
      })
    : staticClients

  const mid = Math.ceil(list.length / 2)

  return (
    <section className="surface-ink-flat relative overflow-hidden border-t border-white/10 py-20 md:py-28">
      <div className="container-xl mb-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="eyebrow-blue">Trusted across the region</span>
          <h2 className="display-3 mt-4 max-w-2xl text-white">
            Banks, governments, telecoms &amp; developers <span className="text-gradient-blue">run on Aptiva.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/55">
          A partner of record for 50+ enterprises worldwide — from national operators to sovereign institutions.
        </p>
      </div>

      <div className="container-xl">
        {/* Glass panel holds the rows so the strip reads as one composed block. */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-5 shadow-[0_30px_80px_-40px_rgba(37,99,235,0.45)] md:p-7">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-brand-blue/20 blur-3xl" />
          <div className="relative mb-5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
            <span>Selected clients</span>
            <span>GCC · East Africa</span>
          </div>
          {/* Mask fades the rows at the panel edges. */}
          <div
            className="relative space-y-2.5"
            style={{ maskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)' }}
          >
            <div className="overflow-hidden"><Row items={list.slice(0, mid)} /></div>
            <div className="overflow-hidden"><Row items={list.slice(mid)} reverse /></div>
          </div>
        </div>
      </div>
    </section>
  )
}

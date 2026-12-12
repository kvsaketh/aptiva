import { useState } from 'react'
import type { Brand } from '@/data/brands'

/**
 * Official logo on a white tile, black & white at rest and full colour on hover.
 * White-only logos (brand.bg === 'dark') are flipped to dark with invert +
 * hue-rotate(180deg), which keeps their accent colours, so every tile matches.
 * Falls back to the brand name when no logo file exists or it fails to load.
 * `fluid` fills the parent's width (grids); `size="lg"` is the larger showcase tile.
 */
export default function BrandMark({ brand, theme = 'dark', fluid, size = 'md' }: {
  brand: Brand; theme?: 'dark' | 'light'; fluid?: boolean; size?: 'md' | 'lg'
}) {
  const [broken, setBroken] = useState(false)
  const showImg = brand.file && !broken
  const lg = size === 'lg'
  const edge = theme === 'dark'
    ? 'border-white/10 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] hover:shadow-[0_18px_40px_-14px_rgba(59,130,246,0.45)]'
    : 'border-ink-900/10 hover:border-ink-900/20 hover:shadow-lift-light'
  const box = lg ? 'h-24 px-6 rounded-2xl' : 'h-[72px] px-5 rounded-xl'
  const width = fluid ? 'w-full' : lg ? 'w-56' : 'w-44'

  return (
    <div
      title={brand.name}
      className={`group/brand flex items-center justify-center border bg-white transition-all duration-500 hover:-translate-y-1 ${box} ${width} ${edge}`}
    >
      {showImg ? (
        <img
          src={brand.file as string}
          alt={brand.name}
          loading="lazy"
          onError={() => setBroken(true)}
          className={`${lg ? 'max-h-14' : 'max-h-11'} max-w-full object-contain opacity-80 grayscale transition-all duration-500 group-hover/brand:opacity-100 group-hover/brand:grayscale-0 ${brand.bg === 'dark' ? 'invert hue-rotate-180' : ''}`}
        />
      ) : (
        <span className="text-center text-[13px] font-semibold leading-tight tracking-[0.01em] text-ink-900/60 transition-colors group-hover/brand:text-ink-900">
          {brand.name}
        </span>
      )}
    </div>
  )
}

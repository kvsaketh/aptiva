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
  brand: Brand; theme?: 'dark' | 'light'; fluid?: boolean; size?: 'sm' | 'md' | 'lg'
}) {
  const [broken, setBroken] = useState(false)
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null)
  const showImg = brand.file && !broken
  const lg = size === 'lg'
  const sm = size === 'sm'
  // Optical sizing: every logo gets the same visual area, so wide wordmarks sit
  // shorter and square marks taller, each capped to the tile's logo box.
  const [maxW, maxH, area] = sm ? [128, 38, 2100] : lg ? [150, 52, 3400] : [150, 46, 2900]
  const fit = (ratio: number) => {
    let h = Math.sqrt(area / ratio), w = h * ratio
    if (w > maxW) { w = maxW; h = w / ratio }
    if (h > maxH) { h = maxH; w = h * ratio }
    return { w: Math.round(w), h: Math.round(h) }
  }
  const edge = theme === 'dark'
    ? 'border-white/10 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] hover:shadow-[0_18px_40px_-14px_rgba(59,130,246,0.45)]'
    : 'border-ink-900/10 hover:border-ink-900/20 hover:shadow-lift-light'
  const box = sm ? 'h-14 px-4 rounded-xl' : lg ? 'h-24 px-6 rounded-2xl' : 'h-[72px] px-5 rounded-xl'
  const width = fluid ? 'w-full' : sm ? 'w-40' : lg ? 'w-56' : 'w-44'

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
          onLoad={(e) => { const i = e.currentTarget; if (i.naturalWidth && i.naturalHeight) setDims(fit(i.naturalWidth / i.naturalHeight)) }}
          style={dims ? { width: dims.w, height: dims.h } : undefined}
          className={`${dims ? '' : sm ? 'max-h-8' : lg ? 'max-h-14' : 'max-h-11'} max-w-full object-contain opacity-80 grayscale transition-all duration-500 group-hover/brand:opacity-100 group-hover/brand:grayscale-0 ${brand.bg === 'dark' ? 'invert hue-rotate-180' : ''}`}
        />
      ) : (
        <span className="text-center text-[13px] font-semibold leading-tight tracking-[0.01em] text-ink-900/60 transition-colors group-hover/brand:text-ink-900">
          {brand.name}
        </span>
      )}
    </div>
  )
}

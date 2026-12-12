import { useState } from 'react'
import type { Brand } from '@/data/brands'

/**
 * Official logo on a fixed-size contrast tile: white for normal logos, ink for
 * white-only (reversed) logos. Black & white at rest, full colour on hover.
 * Falls back to the brand name when no logo file exists or it fails to load.
 * `fluid` fills the parent's width (grids); otherwise a fixed tile (rows, marquees).
 */
export default function BrandMark({ brand, theme = 'dark', fluid }: { brand: Brand; theme?: 'dark' | 'light'; fluid?: boolean }) {
  const [broken, setBroken] = useState(false)
  const showImg = brand.file && !broken
  const ink = brand.bg === 'dark'
  const edge = theme === 'dark' ? 'border-white/10 hover:border-white/30' : 'border-ink-900/10 hover:border-ink-900/25 hover:shadow-lift-light'

  return (
    <div
      title={brand.name}
      className={`group/brand flex h-[72px] items-center justify-center border px-5 transition-all duration-400 ${fluid ? 'w-full' : 'w-44'} ${ink ? 'bg-ink-900' : 'bg-white'} ${edge}`}
    >
      {showImg ? (
        <img
          src={brand.file as string}
          alt={brand.name}
          loading="lazy"
          onError={() => setBroken(true)}
          className="max-h-11 max-w-full object-contain opacity-70 grayscale transition-all duration-400 group-hover/brand:opacity-100 group-hover/brand:grayscale-0"
        />
      ) : (
        <span className={`text-center text-[13px] font-semibold leading-tight tracking-[0.01em] transition-colors ${ink ? 'text-white/70 group-hover/brand:text-white' : 'text-ink-900/60 group-hover/brand:text-ink-900'}`}>
          {brand.name}
        </span>
      )}
    </div>
  )
}

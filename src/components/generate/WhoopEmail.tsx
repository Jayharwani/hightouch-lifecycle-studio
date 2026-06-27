import { useState } from 'react'
import { email, type LayerId, type Variant } from '../../data/whoop'

type Theme = 'dark' | 'light'

interface WhoopEmailProps {
  theme: Theme
  variant: Variant
  ctaFixed: boolean
  legalInserted: boolean
  selectedLayer: LayerId | null
  onSelectLayer: (id: LayerId) => void
}

/* Palette resolved per theme so the same markup renders both ways. */
function palette(theme: Theme) {
  if (theme === 'dark') {
    return {
      bg: '#0A0A0B',
      surface: '#141416',
      surfaceLine: 'rgba(255,255,255,0.06)',
      text: '#FFFFFF',
      text2: '#A1A1AA',
      text3: '#52525B',
      ringTrack: 'rgba(255,255,255,0.10)',
    }
  }
  return {
    bg: '#FFFFFF',
    surface: '#F4F4F5',
    surfaceLine: 'rgba(10,10,11,0.06)',
    text: '#0A0A0B',
    text2: '#71717A',
    text3: '#A1A1AA',
    ringTrack: '#E4E4E7',
  }
}

const GREEN = '#16EC06'
const BLUE = '#67AEFA'

const LAYER_LABELS: Record<LayerId, string> = {
  header: 'Header',
  hero: 'Hero',
  recovery: 'Recovery module',
  cta: 'CTA',
  footer: 'Footer',
}

/* Wraps each email region: hover outline + floating label, click to select. */
function Layer({
  id,
  selected,
  onSelect,
  children,
}: {
  id: LayerId
  selected: boolean
  onSelect: (id: LayerId) => void
  children: React.ReactNode
}) {
  const [hover, setHover] = useState(false)
  const show = hover || selected

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(id)
        }
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative cursor-pointer transition-shadow duration-150"
      style={{
        boxShadow: show ? 'inset 0 0 0 1.5px var(--ht-accent)' : 'inset 0 0 0 0 transparent',
        backgroundColor: hover && !selected ? 'rgba(91,91,214,0.04)' : 'transparent',
      }}
    >
      {show && (
        <span
          className="animate-fade-in pointer-events-none absolute left-2 top-2 z-10 rounded-[var(--r-sm)] px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.02em] text-white"
          style={{ backgroundColor: 'var(--ht-accent)' }}
        >
          {LAYER_LABELS[id]}
        </span>
      )}
      {children}
    </div>
  )
}

/* The recovery ring — 88% green arc on a dark track, with a soft glow. */
function RecoveryRing({ pct, track }: { pct: number; track: string }) {
  const size = 156
  const stroke = 11
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const dash = (pct / 100) * c

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      <defs>
        <filter id="ringGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={GREEN}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        filter="url(#ringGlow)"
      />
      <text
        x="50%"
        y="49%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={track === '#E4E4E7' ? '#0A0A0B' : '#FFFFFF'}
        style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.02em' }}
      >
        {pct}
        <tspan style={{ fontSize: 18, fontWeight: 700 }} dy="-1">
          %
        </tspan>
      </text>
      <text
        x="50%"
        y="63%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={track === '#E4E4E7' ? '#71717A' : '#A1A1AA'}
        style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.14em' }}
      >
        RECOVERY
      </text>
    </svg>
  )
}

export default function WhoopEmail({
  theme,
  variant,
  ctaFixed,
  legalInserted,
  selectedLayer,
  onSelectLayer,
}: WhoopEmailProps) {
  const p = palette(theme)

  const statColor = (tone: 'green' | 'blue' | 'white') =>
    tone === 'green' ? GREEN : tone === 'blue' ? BLUE : p.text

  return (
    <div style={{ backgroundColor: p.bg, color: p.text }}>
      {/* HEADER */}
      <Layer id="header" selected={selectedLayer === 'header'} onSelect={onSelectLayer}>
        <div className="flex items-center justify-center px-8 pb-7 pt-9">
          <span
            className="text-[15px] font-bold"
            style={{ color: p.text, letterSpacing: '0.34em' }}
          >
            WHOOP
          </span>
        </div>
      </Layer>

      {/* HERO */}
      <Layer id="hero" selected={selectedLayer === 'hero'} onSelect={onSelectLayer}>
        <div className="flex flex-col items-center px-8 pb-9 pt-1 text-center">
          <RecoveryRing pct={email.recoveryPct} track={p.ringTrack} />
          <h1
            className="mt-7 text-[30px] font-extrabold uppercase leading-[1.04]"
            style={{ color: p.text, letterSpacing: '-0.02em', maxWidth: 420 }}
          >
            {variant.headline}
          </h1>
          <p
            className="mt-3.5 text-[14px] leading-[1.55]"
            style={{ color: p.text2, maxWidth: 380 }}
          >
            {variant.subhead}
          </p>
        </div>
      </Layer>

      {/* RECOVERY MODULE */}
      <Layer id="recovery" selected={selectedLayer === 'recovery'} onSelect={onSelectLayer}>
        <div className="px-8 pb-9">
          <div
            className="grid grid-cols-3 overflow-hidden rounded-[12px]"
            style={{ backgroundColor: p.surface }}
          >
            {email.stats.map((s, i) => (
              <div
                key={s.label}
                className="px-4 py-5 text-center"
                style={{
                  borderLeft: i > 0 ? `1px solid ${p.surfaceLine}` : 'none',
                }}
              >
                <p
                  className="mb-2 text-[10px] font-semibold uppercase"
                  style={{ color: p.text3, letterSpacing: '0.12em' }}
                >
                  {s.label}
                </p>
                <p
                  className="tnum text-[21px] font-bold leading-none"
                  style={{ color: statColor(s.tone), letterSpacing: '-0.01em' }}
                >
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Layer>

      {/* CTA */}
      <Layer id="cta" selected={selectedLayer === 'cta'} onSelect={onSelectLayer}>
        <div className="flex flex-col items-center px-8 pb-9">
          <div
            className="w-full rounded-[8px] py-4 text-center text-[14px] font-bold uppercase transition-colors duration-300"
            style={{
              backgroundColor: ctaFixed ? '#16EC06' : '#13C705',
              color: ctaFixed ? '#0A0A0B' : 'rgba(10,10,11,0.6)',
              letterSpacing: '0.06em',
              boxShadow: ctaFixed ? '0 0 22px rgba(22,236,6,0.28)' : 'none',
            }}
          >
            {email.ctaPrimary}
          </div>
          <a
            className="mt-4 text-[13px] font-medium underline-offset-4 hover:underline"
            style={{ color: theme === 'dark' ? GREEN : '#0A8A02' }}
          >
            {email.ctaSecondary}
          </a>
        </div>
      </Layer>

      {/* FOOTER */}
      <Layer id="footer" selected={selectedLayer === 'footer'} onSelect={onSelectLayer}>
        <div
          className="px-8 pb-9 pt-7 text-center"
          style={{ borderTop: `1px solid ${p.surfaceLine}` }}
        >
          <span
            className="text-[11px] font-bold"
            style={{ color: p.text3, letterSpacing: '0.28em' }}
          >
            WHOOP
          </span>
          <p className="mt-3 text-[11px] leading-[1.6]" style={{ color: p.text3 }}>
            {email.footer.address}
          </p>
          <p className="mt-2.5 text-[11px]" style={{ color: p.text3 }}>
            <span className="underline underline-offset-2">Unsubscribe</span>
            <span className="px-1.5">·</span>
            <span className="underline underline-offset-2">Manage preferences</span>
          </p>
          {legalInserted && (
            <p
              className="animate-fade-up mx-auto mt-4 max-w-[320px] text-[10.5px] leading-[1.6]"
              style={{ color: p.text3 }}
            >
              {email.footer.legalLine}
            </p>
          )}
        </div>
      </Layer>
    </div>
  )
}

import { Check, X } from 'lucide-react'
import { brandColors, typeScale, voice } from '../../data/whoop'

function SubBlock({
  label,
  children,
  last,
}: {
  label: string
  children: React.ReactNode
  last?: boolean
}) {
  return (
    <div
      className="px-6 py-5"
      style={{ borderBottom: last ? 'none' : '1px solid var(--ht-border)' }}
    >
      <div className="grid grid-cols-[120px_1fr] gap-6 max-[640px]:grid-cols-1 max-[640px]:gap-3">
        <p
          className="pt-0.5 text-[12px] font-semibold uppercase tracking-[0.04em]"
          style={{ color: 'var(--ht-text-3)' }}
        >
          {label}
        </p>
        <div>{children}</div>
      </div>
    </div>
  )
}

export default function BrandProfile() {
  return (
    <div className="ht-card overflow-hidden">
      {/* LOGO */}
      <SubBlock label="Logo">
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="flex h-[58px] w-[150px] items-center justify-center rounded-[var(--r-lg)]"
            style={{ backgroundColor: '#0A0A0B' }}
          >
            <span className="text-[15px] font-bold text-white" style={{ letterSpacing: '0.32em' }}>
              WHOOP
            </span>
          </div>
          <div
            className="flex h-[58px] w-[150px] items-center justify-center rounded-[var(--r-lg)] border"
            style={{ backgroundColor: '#FFFFFF', borderColor: 'var(--ht-border)' }}
          >
            <span className="text-[15px] font-bold" style={{ color: '#0A0A0B', letterSpacing: '0.32em' }}>
              WHOOP
            </span>
          </div>
        </div>
        <p className="mt-3 text-[12px]" style={{ color: 'var(--ht-text-3)' }}>
          Clear space ≥ 1× cap height
        </p>
      </SubBlock>

      {/* COLOR — the hero of this screen: physical chips with depth + lift */}
      <SubBlock label="Color">
        <div className="flex flex-wrap gap-5">
          {brandColors.map((c) => (
            <div key={c.hex} className="group flex flex-col">
              <span
                className="h-16 w-16 rounded-[var(--r-lg)] transition-transform duration-150 group-hover:-translate-y-0.5"
                style={{
                  backgroundColor: c.hex,
                  boxShadow:
                    'inset 0 0 0 1px rgba(11,18,32,0.08), inset 0 1px 0 rgba(255,255,255,0.18), 0 4px 12px rgba(11,18,32,0.10), 0 1px 2px rgba(11,18,32,0.06)',
                }}
              />
              <span className="tnum mt-2.5 text-[12px] font-semibold tracking-tight" style={{ color: 'var(--ht-text)' }}>
                {c.hex}
              </span>
              <span className="text-[11px]" style={{ color: 'var(--ht-text-3)' }}>
                {c.role}
              </span>
            </div>
          ))}
        </div>
      </SubBlock>

      {/* TYPE */}
      <SubBlock label="Type">
        <div className="flex flex-col gap-3">
          {typeScale.map((t) => (
            <div key={t.tier} className="flex items-baseline gap-4">
              <span
                className="w-[58px] shrink-0 text-[11px] font-medium uppercase tracking-[0.04em]"
                style={{ color: 'var(--ht-text-3)' }}
              >
                {t.tier}
              </span>
              <span
                className="truncate"
                style={{
                  color: 'var(--ht-text)',
                  fontSize: t.px,
                  fontWeight: t.weight,
                  letterSpacing: t.tracking,
                  textTransform: t.tier === 'Display' ? 'uppercase' : 'none',
                }}
              >
                {t.sample}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px]" style={{ color: 'var(--ht-text-3)' }}>
          Whoop Sans · stand-in rendered in Inter
        </p>
      </SubBlock>

      {/* VOICE */}
      <SubBlock label="Voice" last>
        <div className="grid grid-cols-2 gap-6 max-[520px]:grid-cols-1 max-[520px]:gap-4">
          <div>
            <p className="mb-2.5 text-[12px] font-semibold" style={{ color: 'var(--ht-text)' }}>
              Do
            </p>
            <ul className="flex flex-col gap-2">
              {voice.do.map((d) => (
                <li key={d} className="flex items-start gap-2 text-[12.5px]" style={{ color: 'var(--ht-text-2)' }}>
                  <Check size={14} strokeWidth={2.25} className="mt-0.5 shrink-0" style={{ color: 'var(--ht-success)' }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-2.5 text-[12px] font-semibold" style={{ color: 'var(--ht-text)' }}>
              Don&apos;t
            </p>
            <ul className="flex flex-col gap-2">
              {voice.dont.map((d) => (
                <li key={d} className="flex items-start gap-2 text-[12.5px]" style={{ color: 'var(--ht-text-2)' }}>
                  <X size={14} strokeWidth={2.25} className="mt-0.5 shrink-0" style={{ color: 'var(--ht-danger)' }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SubBlock>
    </div>
  )
}

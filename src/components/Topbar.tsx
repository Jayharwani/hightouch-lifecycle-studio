import { ArrowUpRight, ChevronRight } from 'lucide-react'
import type { View } from '../data/whoop'

interface TopbarProps {
  view: View
  onNavigate: (view: View) => void
}

const CRUMBS: Record<View, string[]> = {
  generate: ['Generation', 'Win-back · Lapsed members'],
  preview: ['Generation', 'Win-back', 'Preview'],
  orchestration: ['Orchestration', 'Win-back journey'],
  measurement: ['Measurement', 'Win-back · Lapsed members'],
  brand: ['Setup', 'Brand Context'],
}

const PRIMARY: Record<View, string> = {
  generate: 'Ship to Iterable',
  preview: 'Ship to Iterable',
  orchestration: 'Activate journey',
  measurement: 'Export report',
  brand: 'Save context',
}

export default function Topbar({ view, onNavigate }: TopbarProps) {
  const crumbs = CRUMBS[view]
  const showPreview = view === 'generate' || view === 'preview'

  return (
    <header
      className="flex h-14 shrink-0 items-center justify-between border-b px-5"
      style={{ backgroundColor: 'var(--ht-surface)', borderColor: 'var(--ht-border)' }}
    >
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[13px]">
        {crumbs.map((c, i) => (
          <span key={c} className="flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight size={14} strokeWidth={1.5} style={{ color: 'var(--ht-text-3)' }} />
            )}
            <span
              className={i === crumbs.length - 1 ? 'font-medium' : ''}
              style={{
                color: i === crumbs.length - 1 ? 'var(--ht-text)' : 'var(--ht-text-3)',
              }}
            >
              {c}
            </span>
          </span>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1.5 text-[12px] sm:flex" style={{ color: 'var(--ht-text-3)' }}>
          <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--ht-success)' }} />
          Last synced 2m ago
        </span>

        {showPreview && (
          <button
            type="button"
            onClick={() => onNavigate('preview')}
            aria-pressed={view === 'preview'}
            className="focus-ring rounded-[var(--r-lg)] border px-3 py-[7px] text-[13px] font-medium transition-colors duration-150"
            style={{
              borderColor: view === 'preview' ? 'var(--ht-accent)' : 'var(--ht-border-strong)',
              color: view === 'preview' ? 'var(--ht-accent)' : 'var(--ht-text-2)',
              backgroundColor: view === 'preview' ? 'var(--ht-accent-soft)' : 'transparent',
            }}
            onMouseEnter={(e) => {
              if (view !== 'preview') e.currentTarget.style.backgroundColor = 'var(--ht-surface-2)'
            }}
            onMouseLeave={(e) => {
              if (view !== 'preview') e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            Preview
          </button>
        )}

        <button
          type="button"
          className="focus-ring flex items-center gap-1.5 rounded-[var(--r-lg)] px-3.5 py-[7px] text-[13px] font-semibold text-white transition-colors duration-150"
          style={{ backgroundColor: 'var(--ht-primary)' }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--ht-primary-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--ht-primary)')}
        >
          {PRIMARY[view]}
          <ArrowUpRight size={15} strokeWidth={2} />
        </button>
      </div>
    </header>
  )
}

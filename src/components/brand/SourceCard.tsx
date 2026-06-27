import type { Source } from '../../data/whoop'

export default function SourceCard({ source }: { source: Source }) {
  const Icon = source.icon
  return (
    <div className="ht-card ht-card-hover group flex flex-col p-4">
      <div className="mb-3 flex items-start justify-between">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-[var(--r-lg)] border"
          style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface-2)' }}
        >
          <Icon size={17} strokeWidth={1.5} style={{ color: 'var(--ht-text-2)' }} />
        </span>
        <span
          className="flex items-center gap-1.5 rounded-[var(--r-full)] px-2 py-0.5 text-[11px] font-medium"
          style={{ backgroundColor: 'var(--ht-success-soft)', color: 'var(--ht-success)' }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--ht-success)' }} />
          Connected
        </span>
      </div>

      <p className="text-[13.5px] font-semibold" style={{ color: 'var(--ht-text)' }}>
        {source.name}
      </p>
      <p className="mt-0.5 text-[12px]" style={{ color: 'var(--ht-text-2)' }}>
        {source.meta}
      </p>

      <div className="mt-3 flex items-center justify-between border-t pt-2.5" style={{ borderColor: 'var(--ht-border)' }}>
        <span className="tnum text-[12px] font-medium" style={{ color: 'var(--ht-text)' }}>
          {source.count}
        </span>
        <span className="text-[11px]" style={{ color: 'var(--ht-text-3)' }}>
          {source.synced}
        </span>
      </div>
    </div>
  )
}

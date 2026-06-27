import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { agentThread, campaign, guardrailsApplied } from '../../data/whoop'

interface BriefPanelProps {
  onViewBrand: () => void
}

export default function BriefPanel({ onViewBrand }: BriefPanelProps) {
  return (
    <div
      className="scroll-area flex h-full w-[300px] shrink-0 flex-col gap-6 overflow-y-auto border-r px-5 py-6"
      style={{ backgroundColor: 'var(--ht-surface)', borderColor: 'var(--ht-border)' }}
    >
      {/* Campaign */}
      <section>
        <h2 className="mb-4 text-[15px] font-semibold tracking-[-0.005em]" style={{ color: 'var(--ht-text)' }}>
          {campaign.title}
        </h2>

        <dl className="flex flex-col gap-3.5">
          {campaign.rows.map((row) => (
            <div key={row.label} className="flex items-start justify-between gap-3">
              <dt className="pt-0.5 text-[12px]" style={{ color: 'var(--ht-text-3)' }}>
                {row.label}
              </dt>
              <dd className="flex max-w-[180px] flex-col items-end gap-1.5 text-right">
                <span className="flex items-center gap-1.5 text-[13px] font-medium leading-snug" style={{ color: 'var(--ht-text)' }}>
                  {row.isBrand && (
                    <span
                      className="flex h-4 w-4 items-center justify-center rounded-[var(--r-sm)] text-[9px] font-bold text-white"
                      style={{ backgroundColor: '#0A0A0B' }}
                    >
                      W
                    </span>
                  )}
                  {row.value}
                </span>
                {row.pill && (
                  <span
                    className="tnum rounded-[var(--r-full)] px-2 py-0.5 text-[11px] font-medium"
                    style={{ backgroundColor: 'var(--ht-surface-2)', color: 'var(--ht-text-2)' }}
                  >
                    {row.pill}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="h-px" style={{ backgroundColor: 'var(--ht-border)' }} />

      {/* Agent activity */}
      <section>
        <div className="mb-3.5 flex items-center gap-2">
          <span className="agent-grad flex h-5 w-5 items-center justify-center rounded-[var(--r-md)] shadow-sm">
            <Sparkles size={12} strokeWidth={2} color="#fff" />
          </span>
          <h3 className="text-[13px] font-semibold" style={{ color: 'var(--ht-text)' }}>
            Agent activity
          </h3>
        </div>

        <ol className="relative flex flex-col gap-4">
          <span className="absolute bottom-2 left-[5px] top-2 w-px" style={{ backgroundColor: 'var(--ht-border)' }} />
          {agentThread.map((item, i) => {
            const isLast = i === agentThread.length - 1
            return (
              <li key={i} className="relative flex gap-3">
                <span
                  className={`relative z-10 mt-1 h-[11px] w-[11px] shrink-0 rounded-full border-2 ${isLast ? 'agent-grad' : ''}`}
                  style={{
                    backgroundColor: isLast ? undefined : 'var(--ht-surface)',
                    borderColor: isLast ? 'transparent' : 'var(--ht-accent)',
                  }}
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] leading-[1.5]" style={{ color: 'var(--ht-text-2)' }}>
                    {item.text}
                  </p>
                  <p className="mt-1 text-[11px]" style={{ color: 'var(--ht-text-3)' }}>
                    {item.time}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      <div className="h-px" style={{ backgroundColor: 'var(--ht-border)' }} />

      {/* Guardrails applied — fills the space + reinforces the link to Brand Context */}
      <section className="flex-1">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[13px] font-semibold" style={{ color: 'var(--ht-text)' }}>
            Guardrails applied
          </h3>
          <span
            className="tnum rounded-[var(--r-full)] px-2 py-0.5 text-[11px] font-semibold"
            style={{ backgroundColor: 'var(--ht-accent-soft)', color: 'var(--ht-accent)' }}
          >
            {guardrailsApplied.count} active
          </span>
        </div>

        <ul className="flex flex-col gap-2">
          {guardrailsApplied.examples.map((g) => (
            <li key={g} className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--ht-text-2)' }}>
              <Check size={13} strokeWidth={2.5} className="shrink-0" style={{ color: 'var(--ht-success)' }} />
              {g}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onViewBrand}
          className="focus-ring mt-3 flex items-center gap-1 text-[12px] font-medium transition-colors duration-150"
          style={{ color: 'var(--ht-accent)' }}
        >
          From Brand Context
          <ArrowRight size={12} strokeWidth={2} />
        </button>
      </section>

      {/* Ask the agent (inert) */}
      <button
        type="button"
        className="focus-ring flex items-center gap-2 rounded-[var(--r-lg)] border px-3 py-2.5 text-left text-[13px] transition-colors duration-150"
        style={{ borderColor: 'var(--ht-border)', color: 'var(--ht-text-3)' }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--ht-border-strong)')}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--ht-border)')}
      >
        <Sparkles size={14} strokeWidth={1.5} style={{ color: 'var(--ht-accent)' }} />
        Ask the agent…
      </button>
    </div>
  )
}

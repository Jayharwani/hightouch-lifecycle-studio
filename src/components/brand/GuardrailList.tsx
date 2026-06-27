import { useState } from 'react'
import { Link2 } from 'lucide-react'
import { guardrails, type Guardrail, type GuardrailSource } from '../../data/whoop'

const SOURCE_STYLE: Record<GuardrailSource, { bg: string; fg: string }> = {
  Brand: { bg: 'var(--ht-accent-soft)', fg: 'var(--ht-accent)' },
  Legal: { bg: 'var(--ht-warning-soft)', fg: 'var(--ht-warning)' },
  Accessibility: { bg: 'var(--ht-success-soft)', fg: 'var(--ht-success)' },
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onClick}
      className="focus-ring relative h-[22px] w-[38px] shrink-0 rounded-full transition-colors duration-150"
      style={{ backgroundColor: on ? 'var(--ht-accent)' : 'var(--ht-border-strong)' }}
    >
      <span
        className="absolute top-[3px] h-4 w-4 rounded-full bg-white transition-all duration-150"
        style={{
          left: on ? '19px' : '3px',
          boxShadow: '0 1px 2px rgba(11,18,32,0.2)',
        }}
      />
    </button>
  )
}

function GuardrailRow({ rule, last }: { rule: Guardrail; last: boolean }) {
  const [on, setOn] = useState(true)
  const tag = SOURCE_STYLE[rule.source]

  return (
    <div
      className="flex items-center gap-4 py-3.5"
      style={{ borderBottom: last ? 'none' : '1px solid var(--ht-border)' }}
    >
      <span
        className="w-[92px] shrink-0 rounded-[var(--r-full)] px-2 py-1 text-center text-[11px] font-semibold"
        style={{ backgroundColor: tag.bg, color: tag.fg, opacity: on ? 1 : 0.5 }}
      >
        {rule.source}
      </span>

      <span
        className="flex-1 text-[13px] leading-snug transition-colors duration-150"
        style={{ color: on ? 'var(--ht-text)' : 'var(--ht-text-3)' }}
      >
        {rule.rule}
        {rule.linked && (
          <span
            className="ml-2 inline-flex items-center gap-1 rounded-[var(--r-full)] px-1.5 py-0.5 align-middle text-[10px] font-medium"
            style={{ backgroundColor: 'var(--ht-surface-2)', color: 'var(--ht-text-3)' }}
            title="This guardrail is the check flagged in the current Generation review"
          >
            <Link2 size={10} strokeWidth={2} />
            Flagged in Generation
          </span>
        )}
      </span>

      <Toggle on={on} onClick={() => setOn(!on)} />
    </div>
  )
}

export default function GuardrailList() {
  return (
    <div className="ht-card px-6 py-1">
      {guardrails.map((g, i) => (
        <GuardrailRow key={g.id} rule={g} last={i === guardrails.length - 1} />
      ))}
    </div>
  )
}

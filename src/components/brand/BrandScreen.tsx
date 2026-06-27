import BrandProfile from './BrandProfile'
import GuardrailList from './GuardrailList'
import SourceCard from './SourceCard'
import { sources } from '../../data/whoop'

function SectionHeading({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-[17px] font-semibold tracking-[-0.01em]" style={{ color: 'var(--ht-text)' }}>
        {title}
      </h2>
      {hint && (
        <p className="mt-1 text-[13px]" style={{ color: 'var(--ht-text-3)' }}>
          {hint}
        </p>
      )}
    </div>
  )
}

export default function BrandScreen() {
  return (
    <div className="scroll-area h-full overflow-y-auto">
      <div className="animate-fade-up mx-auto w-full max-w-[1080px] px-10 py-12">
        {/* Header */}
        <header className="mb-12 flex items-start justify-between gap-6">
          <div>
            <h1 className="text-[25px] font-semibold tracking-[-0.02em]" style={{ color: 'var(--ht-text)' }}>
              Brand Context
            </h1>
            <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed" style={{ color: 'var(--ht-text-2)' }}>
              The rules every agent follows when it creates or reviews creative for Whoop.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <span
              className="flex items-center gap-2 rounded-[var(--r-full)] border px-2.5 py-1.5"
              style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)' }}
            >
              <span
                className="flex h-5 w-5 items-center justify-center rounded-[var(--r-sm)] text-[10px] font-bold text-white"
                style={{ backgroundColor: '#0A0A0B' }}
              >
                W
              </span>
              <span className="text-[12.5px] font-medium" style={{ color: 'var(--ht-text)' }}>
                Whoop
              </span>
            </span>
            <span
              className="flex items-center gap-1.5 rounded-[var(--r-full)] px-2.5 py-1.5 text-[12px] font-medium"
              style={{ backgroundColor: 'var(--ht-success-soft)', color: 'var(--ht-success)' }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--ht-success)' }} />
              Synced 2h ago
            </span>
          </div>
        </header>

        {/* Section 1 — sources */}
        <section className="mb-14">
          <SectionHeading title="Connected sources" />
          <div className="grid grid-cols-3 gap-4 max-[860px]:grid-cols-2 max-[560px]:grid-cols-1">
            {sources.map((s) => (
              <SourceCard key={s.id} source={s} />
            ))}
          </div>
        </section>

        {/* Section 2 — brand profile */}
        <section className="mb-14">
          <SectionHeading title="Extracted brand profile" />
          <BrandProfile />
        </section>

        {/* Section 3 — guardrails */}
        <section className="mb-4">
          <SectionHeading
            title="Guardrails"
            hint="Applied automatically every time an agent generates or reviews creative."
          />
          <GuardrailList />
        </section>
      </div>
    </div>
  )
}

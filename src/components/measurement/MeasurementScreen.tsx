import { ArrowUpRight, Sparkles } from 'lucide-react'
import {
  kpis,
  reactSeries,
  recommendations,
  variantPerf,
  type Kpi,
} from '../../data/whoop'

interface MeasurementScreenProps {
  onViewGenerate: () => void
}

/* ---- sparkline ---- */
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 104
  const h = 30
  const min = Math.min(...data)
  const max = Math.max(...data)
  const span = max - min || 1
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - 2 - ((v - min) / span) * (h - 4)
    return [x, y]
  })
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const area = `${line} L ${w} ${h} L 0 ${h} Z`
  const id = `sp-${color.replace(/[^a-z]/gi, '')}`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="2" fill={color} />
    </svg>
  )
}

function KpiCard({ kpi, index }: { kpi: Kpi; index: number }) {
  return (
    <div className="ht-card ht-card-hover animate-rise flex flex-col p-5" style={{ animationDelay: `${index * 50}ms` }}>
      <p className="text-[12.5px] font-medium" style={{ color: 'var(--ht-text-3)' }}>{kpi.label}</p>
      <p className="tnum mt-2 text-[28px] font-bold leading-none tracking-[-0.02em]" style={{ color: 'var(--ht-text)' }}>{kpi.value}</p>
      <div className="mt-3 flex items-end justify-between">
        <span className="tnum inline-flex items-center gap-1 text-[12px] font-semibold" style={{ color: 'var(--ht-success)' }}>
          <ArrowUpRight size={13} strokeWidth={2.25} />
          {kpi.delta}
        </span>
        <Sparkline data={kpi.spark} color="var(--ht-success)" />
      </div>
    </div>
  )
}

/* ---- hero area chart: Variant 1 vs Control ---- */
function ReactivationChart() {
  const W = 760
  const H = 240
  const padX = 10
  const padTop = 18
  const padBottom = 26
  const n = reactSeries.days
  const max = Math.max(...reactSeries.variant1) * 1.08
  const xAt = (i: number) => padX + (i / (n - 1)) * (W - 2 * padX)
  const yAt = (v: number) => H - padBottom - (v / max) * (H - padTop - padBottom)

  const toLine = (arr: number[]) =>
    arr.map((v, i) => `${i ? 'L' : 'M'} ${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ')
  const v1Line = toLine(reactSeries.variant1)
  const v1Area = `${v1Line} L ${xAt(n - 1)} ${H - padBottom} L ${xAt(0)} ${H - padBottom} Z`
  const ctrlLine = toLine(reactSeries.control)

  const gridYs = [0.25, 0.5, 0.75, 1].map((f) => H - padBottom - f * (H - padTop - padBottom))

  return (
    <div className="ht-card p-5">
      <div className="mb-1 flex items-start justify-between">
        <div>
          <h3 className="text-[14px] font-semibold tracking-[-0.005em]" style={{ color: 'var(--ht-text)' }}>Reactivations</h3>
          <p className="text-[12px]" style={{ color: 'var(--ht-text-3)' }}>Last 14 days · cumulative</p>
        </div>
        <div className="flex items-center gap-4 text-[12px]">
          <span className="flex items-center gap-1.5" style={{ color: 'var(--ht-text-2)' }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--ht-accent)' }} /> Variant 1
          </span>
          <span className="flex items-center gap-1.5" style={{ color: 'var(--ht-text-3)' }}>
            <span className="h-2 w-4 rounded-full" style={{ background: 'repeating-linear-gradient(90deg, var(--ht-border-strong) 0 4px, transparent 4px 7px)' }} /> Control
          </span>
        </div>
      </div>

      <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ht-accent)" stopOpacity="0.20" />
            <stop offset="100%" stopColor="var(--ht-accent)" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        {gridYs.map((y, i) => (
          <line key={i} x1={padX} y1={y} x2={W - padX} y2={y} stroke="var(--ht-border)" strokeWidth="1" strokeDasharray="2 4" />
        ))}
        <path d={v1Area} fill="url(#areaFill)" />
        <path d={ctrlLine} fill="none" stroke="var(--ht-border-strong)" strokeWidth="1.75" strokeDasharray="4 4" strokeLinecap="round" />
        <path d={v1Line} fill="none" stroke="var(--ht-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={xAt(n - 1)} cy={yAt(reactSeries.variant1[n - 1])} r="3.5" fill="var(--ht-accent)" stroke="#fff" strokeWidth="1.5" />
      </svg>
      <div className="mt-1 flex justify-between text-[11px]" style={{ color: 'var(--ht-text-3)' }}>
        <span>Day 1</span>
        <span>Day 7</span>
        <span>Day 14</span>
      </div>
    </div>
  )
}

/* ---- variant performance bars ---- */
function VariantBars() {
  const max = Math.max(...variantPerf.map((v) => v.conv))
  return (
    <div className="ht-card p-5">
      <h3 className="mb-4 text-[14px] font-semibold tracking-[-0.005em]" style={{ color: 'var(--ht-text)' }}>
        Variant performance
        <span className="ml-2 text-[12px] font-normal" style={{ color: 'var(--ht-text-3)' }}>conversion</span>
      </h3>
      <div className="flex flex-col gap-3.5">
        {variantPerf.map((v) => (
          <div key={v.name} className="flex items-center gap-3">
            <div className="w-[120px] shrink-0">
              <p className="text-[12.5px] font-medium" style={{ color: 'var(--ht-text)' }}>{v.name}</p>
              <p className="text-[11px]" style={{ color: 'var(--ht-text-3)' }}>{v.angle}</p>
            </div>
            <div className="relative h-7 flex-1 overflow-hidden rounded-[var(--r-md)]" style={{ backgroundColor: 'var(--ht-surface-2)' }}>
              <div
                className="h-full rounded-[var(--r-md)] transition-all duration-500"
                style={{ width: `${(v.conv / max) * 100}%`, backgroundColor: v.winner ? 'var(--ht-accent)' : 'var(--ht-border-strong)' }}
              />
            </div>
            <span className="tnum w-[88px] shrink-0 text-right text-[12.5px] font-semibold" style={{ color: 'var(--ht-text)' }}>
              {v.conv.toFixed(1)}%
              {v.winner && (
                <span className="ml-1.5 rounded-[var(--r-full)] px-1.5 py-0.5 text-[10px] font-semibold uppercase" style={{ backgroundColor: 'var(--ht-accent-soft)', color: 'var(--ht-accent)' }}>
                  Winner
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---- agent recommendations (loop-closer) ---- */
function Recommendations({ onViewGenerate }: { onViewGenerate: () => void }) {
  return (
    <div className="ht-card overflow-hidden">
      <div className="flex items-center gap-2.5 border-b px-5 py-4" style={{ borderColor: 'var(--ht-border)', background: 'var(--ht-agent-soft)' }}>
        <span className="agent-grad flex h-7 w-7 items-center justify-center rounded-[var(--r-md)] shadow-sm">
          <Sparkles size={14} strokeWidth={2} color="#fff" />
        </span>
        <div className="flex-1">
          <h3 className="text-[14px] font-semibold tracking-[-0.005em]" style={{ color: 'var(--ht-text)' }}>Recommendations</h3>
          <p className="text-[11.5px]" style={{ color: 'var(--ht-text-3)' }}>From the agent, based on this send</p>
        </div>
      </div>
      <ul>
        {recommendations.map((r, i) => (
          <li key={r.id} className="flex items-start gap-3 px-5 py-3.5" style={{ borderTop: i > 0 ? '1px solid var(--ht-border)' : 'none' }}>
            <p className="flex-1 text-[12.5px] leading-snug" style={{ color: 'var(--ht-text-2)' }}>{r.text}</p>
            <button
              type="button"
              onClick={r.action === 'Apply' || r.action === 'Regenerate' ? onViewGenerate : undefined}
              className="focus-ring shrink-0 rounded-[var(--r-md)] border px-2.5 py-1.5 text-[12px] font-semibold transition-colors duration-150"
              style={{ borderColor: 'var(--ht-border-strong)', color: 'var(--ht-text-2)' }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--ht-surface-2)' }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              {r.action}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function MeasurementScreen({ onViewGenerate }: MeasurementScreenProps) {
  return (
    <div className="scroll-area h-full overflow-y-auto">
      <div className="animate-fade-up mx-auto w-full max-w-[1080px] px-10 py-12">
        <header className="mb-8">
          <h1 className="text-[25px] font-semibold tracking-[-0.02em]" style={{ color: 'var(--ht-text)' }}>Measurement</h1>
          <p className="mt-2 text-[14px]" style={{ color: 'var(--ht-text-2)' }}>
            How the win-back send performed against control, and what to do next.
          </p>
        </header>

        {/* KPI row */}
        <div className="mb-6 grid grid-cols-4 gap-4 max-[880px]:grid-cols-2">
          {kpis.map((k, i) => (
            <KpiCard key={k.id} kpi={k} index={i} />
          ))}
        </div>

        {/* hero chart */}
        <div className="mb-6">
          <ReactivationChart />
        </div>

        {/* comparison + recommendations */}
        <div className="grid grid-cols-[1.15fr_1fr] gap-6 max-[880px]:grid-cols-1">
          <VariantBars />
          <Recommendations onViewGenerate={onViewGenerate} />
        </div>
      </div>
    </div>
  )
}

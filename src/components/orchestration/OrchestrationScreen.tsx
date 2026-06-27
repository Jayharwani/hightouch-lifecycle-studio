import { useState } from 'react'
import {
  Clock,
  GitBranch,
  LogIn,
  Mail,
  ShieldCheck,
  Split,
  Target,
  type LucideIcon,
} from 'lucide-react'
import MiniEmail from '../shared/MiniEmail'
import {
  journey,
  journeyEdges,
  variants,
  type JourneyNode,
  type NodeType,
} from '../../data/whoop'

interface OrchestrationScreenProps {
  onViewBrand: () => void
}

const NODE_ICON: Record<NodeType, LucideIcon> = {
  entry: LogIn,
  wait: Clock,
  send: Mail,
  branch: GitBranch,
  abtest: Split,
  goal: Target,
}

const NODE_H: Record<string, number> = {
  entry: 64,
  wait1: 58,
  send1: 86,
  branch: 62,
  wait3: 58,
  sendTrends: 78,
  abtest: 62,
  var3: 76,
  var4: 76,
  goal: 66,
}

const byId = (id: string) => journey.nodes.find((n) => n.id === id)!

/* Orthogonal elbow path with rounded corners. */
function elbow(x1: number, y1: number, x2: number, y2: number, midY: number) {
  if (Math.abs(x2 - x1) < 1) return `M ${x1} ${y1} L ${x2} ${y2}`
  const r = 10
  const dir = x2 > x1 ? 1 : -1
  return [
    `M ${x1} ${y1}`,
    `L ${x1} ${midY - r}`,
    `Q ${x1} ${midY} ${x1 + dir * r} ${midY}`,
    `L ${x2 - dir * r} ${midY}`,
    `Q ${x2} ${midY} ${x2} ${midY + r}`,
    `L ${x2} ${y2}`,
  ].join(' ')
}

function NodeCard({
  node,
  selected,
  onSelect,
}: {
  node: JourneyNode
  selected: boolean
  onSelect: (id: string) => void
}) {
  const Icon = NODE_ICON[node.type]
  const isGoal = node.type === 'goal'
  const variant =
    node.config.variant === 'Variant 3'
      ? variants[2]
      : node.config.variant === 'Variant 4'
        ? variants[3]
        : variants[0]
  const showThumb = node.id === 'send1' || node.id === 'sendTrends'

  const inner = (
    <button
      type="button"
      onClick={() => onSelect(node.id)}
      className="ht-card flex h-full w-full items-center gap-2.5 px-3 text-left transition-shadow duration-150"
      style={{
        borderColor: selected ? 'transparent' : isGoal ? 'var(--ht-success)' : 'var(--ht-border)',
        background: isGoal ? 'var(--ht-success-soft)' : 'var(--ht-surface)',
      }}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--r-md)]"
        style={{
          backgroundColor: isGoal ? 'var(--ht-success)' : 'var(--ht-surface-2)',
          color: isGoal ? '#fff' : 'var(--ht-text-2)',
        }}
      >
        <Icon size={15} strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12.5px] font-semibold" style={{ color: 'var(--ht-text)' }}>
          {node.title}
        </span>
        <span className="block truncate text-[11px]" style={{ color: 'var(--ht-text-3)' }}>
          {node.sub}
        </span>
      </span>
      {showThumb && (
        <span className="shrink-0 overflow-hidden rounded-[var(--r-sm)]" style={{ boxShadow: '0 1px 3px rgba(11,18,32,.25)' }}>
          <MiniEmail width={34} height={46} theme="dark" variant={variant} />
        </span>
      )}
    </button>
  )

  return (
    <div
      className="absolute"
      style={{ left: node.x - node.w / 2, top: node.y, width: node.w, height: NODE_H[node.id] }}
    >
      {selected ? (
        <div className="agent-grad h-full w-full rounded-[calc(var(--r-2xl)+1.5px)] p-[1.5px]">{inner}</div>
      ) : (
        inner
      )}
    </div>
  )
}

export default function OrchestrationScreen({ onViewBrand }: OrchestrationScreenProps) {
  const [selected, setSelected] = useState('send1')
  const node = byId(selected)
  const Icon = NODE_ICON[node.type]
  const cfgVariant =
    node.config.variant === 'Variant 3'
      ? variants[2]
      : node.config.variant === 'Variant 4'
        ? variants[3]
        : variants[0]

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      {/* screen header */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b px-6" style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)' }}>
        <div className="flex items-center gap-3">
          <h1 className="text-[17px] font-semibold tracking-[-0.01em]" style={{ color: 'var(--ht-text)' }}>
            {journey.title}
          </h1>
          <span className="rounded-[var(--r-full)] px-2 py-0.5 text-[11px] font-semibold" style={{ backgroundColor: 'var(--ht-warning-soft)', color: 'var(--ht-warning)' }}>
            {journey.status}
          </span>
        </div>
        <span className="text-[12px]" style={{ color: 'var(--ht-text-3)' }}>
          {journey.nodes.length} steps · activates via Iterable
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* canvas */}
        <div className="scroll-area animate-fade-up min-w-0 flex-1 overflow-auto">
          <div className="mx-auto" style={{ width: journey.canvas.w, height: journey.canvas.h, position: 'relative', paddingBottom: 40 }}>
            {/* connectors */}
            <svg className="absolute inset-0" width={journey.canvas.w} height={journey.canvas.h} style={{ overflow: 'visible' }}>
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="var(--ht-border-strong)" strokeWidth="1.5" />
                </marker>
              </defs>
              {journeyEdges.map((e, i) => {
                const from = byId(e.from)
                const to = byId(e.to)
                const x1 = from.x
                const y1 = from.y + NODE_H[from.id]
                const x2 = to.x
                const y2 = to.y
                const midY = e.midY ?? (y1 + y2) / 2
                const d = elbow(x1, y1, x2, y2, midY)
                return (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke="var(--ht-border-strong)"
                    strokeWidth="1.5"
                    markerEnd="url(#arrow)"
                  />
                )
              })}
            </svg>

            {/* edge labels */}
            {journeyEdges.filter((e) => e.label).map((e, i) => {
              const from = byId(e.from)
              const to = byId(e.to)
              const x = to.x
              const y = e.midY ?? (from.y + NODE_H[from.id] + to.y) / 2
              return (
                <span
                  key={i}
                  className="tnum absolute -translate-x-1/2 -translate-y-1/2 rounded-[var(--r-full)] border px-2 py-0.5 text-[10.5px] font-medium"
                  style={{ left: x, top: e.midY ? y + 26 : y, borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)', color: 'var(--ht-text-2)' }}
                >
                  {e.label}
                </span>
              )
            })}

            {/* nodes */}
            {journey.nodes.map((n) => (
              <NodeCard key={n.id} node={n} selected={n.id === selected} onSelect={setSelected} />
            ))}
          </div>
        </div>

        {/* config rail */}
        <aside className="scroll-area w-[340px] shrink-0 overflow-y-auto border-l px-5 py-6" style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)' }}>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-[var(--r-md)]" style={{ backgroundColor: 'var(--ht-surface-2)', color: 'var(--ht-text-2)' }}>
              <Icon size={16} strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[14px] font-semibold tracking-[-0.005em]" style={{ color: 'var(--ht-text)' }}>{node.title}</p>
              <p className="text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--ht-text-3)' }}>{node.type} step</p>
            </div>
          </div>

          {/* variant thumbnail */}
          {node.config.variant && (
            <div className="ht-card mb-4 flex items-center gap-3 p-3">
              <span className="shrink-0 overflow-hidden rounded-[var(--r-md)]" style={{ boxShadow: '0 2px 8px rgba(11,18,32,.3)' }}>
                <MiniEmail width={56} height={74} theme="dark" variant={cfgVariant} />
              </span>
              <div>
                <p className="text-[12.5px] font-semibold" style={{ color: 'var(--ht-text)' }}>{node.config.variant}</p>
                <p className="text-[11.5px]" style={{ color: 'var(--ht-text-3)' }}>{node.sub}</p>
              </div>
            </div>
          )}

          {/* config rows */}
          <dl className="flex flex-col">
            {node.config.rows.map((r, i) => (
              <div key={r.label} className="flex items-start justify-between gap-4 py-2.5" style={{ borderTop: i > 0 ? '1px solid var(--ht-border)' : 'none' }}>
                <dt className="text-[12px]" style={{ color: 'var(--ht-text-3)' }}>{r.label}</dt>
                <dd className="max-w-[190px] text-right text-[12.5px] font-medium" style={{ color: 'var(--ht-text)' }}>{r.value}</dd>
              </div>
            ))}
          </dl>

          {/* guardrail tie-back */}
          {node.config.guardrail && (
            <button
              type="button"
              onClick={onViewBrand}
              className="focus-ring mt-4 flex w-full items-center gap-2 rounded-[var(--r-lg)] border px-3 py-2.5 text-left transition-colors duration-150"
              style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-success-soft)' }}
            >
              <ShieldCheck size={15} strokeWidth={1.75} style={{ color: 'var(--ht-success)' }} />
              <span className="flex-1 text-[12px] font-medium" style={{ color: 'var(--ht-text)' }}>
                Renders via Brand Context guardrails
              </span>
              <span className="text-[12px] font-semibold" style={{ color: 'var(--ht-success)' }}>✓</span>
            </button>
          )}
        </aside>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Check, CornerUpLeft, Forward, Monitor, Moon, Smartphone, Star, Sun, Trash2 } from 'lucide-react'
import MiniEmail from '../shared/MiniEmail'
import WhoopEmail from '../generate/WhoopEmail'
import {
  deliverabilityChecks,
  deliverabilityScore,
  email,
  inboxList,
  previewClients,
  renderGrid,
  variants,
  type PreviewClient,
} from '../../data/whoop'

type Theme = 'dark' | 'light'
type Device = 'desktop' | 'mobile'

interface PreviewScreenProps {
  onBack: () => void
}

/* ---- small segmented control ---- */
function Seg<T extends string>({
  options,
  value,
  onChange,
  icons,
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  icons?: Record<string, React.ReactNode>
}) {
  return (
    <div className="flex items-center rounded-[var(--r-md)] border p-0.5" style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface-2)' }}>
      {options.map((o) => {
        const active = o === value
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className="focus-ring flex h-7 items-center gap-1.5 rounded-[var(--r-sm)] px-2.5 text-[12px] font-medium transition-colors duration-150"
            style={{ backgroundColor: active ? 'var(--ht-surface)' : 'transparent', color: active ? 'var(--ht-text)' : 'var(--ht-text-3)', boxShadow: active ? 'var(--shadow-sm)' : 'none' }}
          >
            {icons?.[o]}
            {o}
          </button>
        )
      })}
    </div>
  )
}

/* ---- inbox-list row ---- */
function InboxRow({
  sender,
  subject,
  preview,
  time,
  real,
  selected,
}: {
  sender: string
  subject: string
  preview: string
  time: string
  real?: boolean
  selected?: boolean
}) {
  return (
    <div
      className="flex gap-3 border-b px-4 py-3 transition-colors duration-150"
      style={{
        borderColor: 'var(--ht-border)',
        backgroundColor: selected ? 'var(--ht-accent-soft)' : 'transparent',
        opacity: real ? 1 : 0.55,
      }}
    >
      <span
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
        style={{
          backgroundColor: real ? '#0A0A0B' : 'var(--ht-surface-2)',
          color: real ? '#fff' : 'var(--ht-text-2)',
        }}
      >
        {real ? 'W' : sender[0]}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className="truncate text-[12.5px]"
            style={{ color: 'var(--ht-text)', fontWeight: real ? 700 : 600 }}
          >
            {sender}
          </span>
          <span className="shrink-0 text-[11px]" style={{ color: 'var(--ht-text-3)' }}>
            {time}
          </span>
        </div>
        <p
          className="truncate text-[12.5px]"
          style={{ color: 'var(--ht-text)', fontWeight: real ? 600 : 400 }}
        >
          {subject}
        </p>
        <p className="truncate text-[12px]" style={{ color: 'var(--ht-text-3)' }}>
          {preview}
        </p>
      </div>
      {real && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: 'var(--ht-accent)' }} />}
    </div>
  )
}

/* ---- client chrome around the opened email ---- */
function ClientChrome({ client, children }: { client: PreviewClient; children: React.ReactNode }) {
  const tint = client === 'Outlook' ? '#0F6CBD' : 'var(--ht-text)'
  return (
    <div className="ht-card overflow-hidden">
      {/* header bar */}
      <div className="border-b px-5 py-3.5" style={{ borderColor: 'var(--ht-border)' }}>
        <div className="mb-2.5 flex items-start justify-between gap-3">
          <p className="text-[16px] font-semibold tracking-[-0.01em]" style={{ color: 'var(--ht-text)' }}>
            {email.subject}
          </p>
          <div className="flex items-center gap-1.5" style={{ color: 'var(--ht-text-3)' }}>
            <CornerUpLeft size={15} strokeWidth={1.75} />
            <Forward size={15} strokeWidth={1.75} />
            {client === 'Apple Mail' && <Trash2 size={15} strokeWidth={1.75} />}
            {client !== 'Apple Mail' && <Star size={15} strokeWidth={1.75} />}
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white"
            style={{ backgroundColor: '#0A0A0B' }}
          >
            W
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px]" style={{ color: 'var(--ht-text)' }}>
              <span className="font-semibold">WHOOP</span>{' '}
              <span style={{ color: 'var(--ht-text-3)' }}>&lt;hello@whoop.com&gt;</span>
            </p>
            <p className="text-[11.5px]" style={{ color: 'var(--ht-text-3)' }}>
              to jordan@hey.com · 9:41 AM
            </p>
          </div>
          <span
            className="rounded-[var(--r-full)] px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: 'var(--ht-surface-2)', color: tint }}
          >
            {client}
          </span>
        </div>
      </div>
      {/* the email */}
      <div className="flex justify-center bg-[var(--ht-surface-2)] p-4">{children}</div>
    </div>
  )
}

/* ---- circular deliverability gauge ---- */
function ScoreGauge({ score }: { score: number }) {
  const size = 132
  const stroke = 10
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const dash = (score / 100) * c
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5b5bd6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ht-surface-2)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="url(#gaugeGrad)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" fill="var(--ht-text)" style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em' }}>
        {score}
      </text>
      <text x="50%" y="63%" textAnchor="middle" dominantBaseline="middle" fill="var(--ht-text-3)" style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em' }}>
        / 100
      </text>
    </svg>
  )
}

export default function PreviewScreen({ onBack }: PreviewScreenProps) {
  const [client, setClient] = useState<PreviewClient>('Apple Mail')
  const [theme, setTheme] = useState<Theme>('dark')
  const [device, setDevice] = useState<Device>('desktop')

  const frameWidth = device === 'mobile' ? 320 : 520

  // inbox list with the real send injected as the 3rd row
  const rows = [...inboxList]
  const realRow = {
    sender: 'WHOOP',
    subject: email.subject,
    preview: email.preheader,
    time: '9:41 AM',
    real: true,
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      {/* context bar */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b px-5" style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)' }}>
        <div className="flex items-center gap-2 text-[13px]">
          <button type="button" onClick={onBack} className="focus-ring font-medium transition-colors hover:underline" style={{ color: 'var(--ht-text-2)' }}>
            Win-back · Lapsed members
          </button>
          <span style={{ color: 'var(--ht-text-3)' }}>·</span>
          <span className="font-medium" style={{ color: 'var(--ht-text)' }}>Variant 1</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Seg options={previewClients} value={client} onChange={setClient} />
          <Seg
            options={['Light', 'Dark'] as const}
            value={theme === 'dark' ? 'Dark' : 'Light'}
            onChange={(v) => setTheme(v === 'Dark' ? 'dark' : 'light')}
            icons={{ Light: <Sun size={13} strokeWidth={1.75} />, Dark: <Moon size={13} strokeWidth={1.75} /> }}
          />
          <Seg
            options={['Desktop', 'Mobile'] as const}
            value={device === 'mobile' ? 'Mobile' : 'Desktop'}
            onChange={(v) => setDevice(v === 'Mobile' ? 'mobile' : 'desktop')}
            icons={{ Desktop: <Monitor size={13} strokeWidth={1.75} />, Mobile: <Smartphone size={13} strokeWidth={1.75} /> }}
          />
        </div>
      </div>

      {/* body: inbox list · opened email + grid · deliverability */}
      <div className="flex min-h-0 flex-1">
        {/* inbox list */}
        <aside className="scroll-area w-[300px] shrink-0 overflow-y-auto border-r" style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)' }}>
          <p className="px-4 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--ht-text-3)' }}>
            Inbox · how it lands
          </p>
          <InboxRow {...rows[0]} />
          <InboxRow {...rows[1]} />
          <InboxRow {...realRow} selected />
          <InboxRow {...rows[2]} />
          <InboxRow {...rows[3]} />
        </aside>

        {/* center */}
        <div className="scroll-area animate-fade-up min-w-0 flex-1 overflow-y-auto px-8 py-8">
          <div className="mx-auto" style={{ maxWidth: 600 }}>
            <ClientChrome client={client}>
              <div className="overflow-hidden rounded-[var(--r-lg)]" style={{ width: frameWidth, maxWidth: '100%', boxShadow: '0 8px 24px -12px rgba(11,18,32,.4)' }}>
                <WhoopEmail
                  theme={theme}
                  variant={variants[0]}
                  ctaFixed
                  legalInserted
                  selectedLayer={null}
                  onSelectLayer={() => {}}
                />
              </div>
            </ClientChrome>

            {/* render grid */}
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-2">
                <h3 className="text-[13px] font-semibold" style={{ color: 'var(--ht-text)' }}>Renders clean across</h3>
                <span className="text-[12px]" style={{ color: 'var(--ht-text-3)' }}>6 client + device combinations</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {renderGrid.map((g) => {
                  const isActive = g.client === client && (g.theme === theme) && (g.device === device)
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => { setClient(g.client); setTheme(g.theme); setDevice(g.device) }}
                      className="focus-ring group relative overflow-hidden rounded-[var(--r-lg)] border transition-all duration-150"
                      style={{ borderColor: isActive ? 'var(--ht-accent)' : 'var(--ht-border)', borderWidth: isActive ? 2 : 1 }}
                    >
                      <MiniEmail width={132} height={150} natural={g.device === 'mobile' ? 390 : 600} theme={g.theme} />
                      <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--ht-success)' }}>
                        <Check size={10} strokeWidth={3} color="#fff" />
                      </span>
                      <span className="block border-t px-2 py-1.5 text-left text-[11px] font-medium" style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)', color: isActive ? 'var(--ht-accent)' : 'var(--ht-text-2)' }}>
                        {g.client} · {g.device === 'mobile' ? 'Mobile' : g.theme === 'dark' ? 'Dark' : 'Light'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* deliverability rail */}
        <aside className="scroll-area w-[320px] shrink-0 overflow-y-auto border-l px-5 py-6" style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)' }}>
          <h3 className="text-[13px] font-semibold" style={{ color: 'var(--ht-text)' }}>Deliverability</h3>
          <div className="mt-4 flex flex-col items-center">
            <ScoreGauge score={deliverabilityScore} />
            <p className="mt-2 text-[12px]" style={{ color: 'var(--ht-text-3)' }}>Reliably lands in the inbox</p>
          </div>

          <ul className="mt-5">
            {deliverabilityChecks.map((row, i) => (
              <li key={row.label} className="flex items-center justify-between gap-3 py-2.5" style={{ borderTop: i > 0 ? '1px solid var(--ht-border)' : 'none' }}>
                <span className="text-[12.5px]" style={{ color: 'var(--ht-text)' }}>{row.label}</span>
                <span className="flex shrink-0 items-center gap-1.5">
                  <span className="tnum text-[12px] font-medium" style={{ color: row.tone === 'ok' ? 'var(--ht-text-2)' : 'var(--ht-text-3)' }}>{row.status}</span>
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full" style={{ backgroundColor: row.tone === 'ok' ? 'var(--ht-success-soft)' : 'var(--ht-surface-2)' }}>
                    <Check size={11} strokeWidth={3} color={row.tone === 'ok' ? 'var(--ht-success)' : 'var(--ht-text-3)'} />
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}

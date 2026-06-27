import { ArrowRight, Monitor, Moon, Smartphone, Sun } from 'lucide-react'
import WhoopEmail from './WhoopEmail'
import { email, type LayerId, type Variant } from '../../data/whoop'

type Theme = 'dark' | 'light'
type Device = 'desktop' | 'mobile'

interface EmailCanvasProps {
  theme: Theme
  device: Device
  variant: Variant
  ctaFixed: boolean
  legalInserted: boolean
  selectedLayer: LayerId | null
  onSelectLayer: (id: LayerId) => void
  onSetTheme: (t: Theme) => void
  onSetDevice: (d: Device) => void
  onPreview: () => void
}

function SegButton({
  active,
  onClick,
  children,
  label,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className="focus-ring flex h-7 items-center gap-1.5 rounded-[var(--r-md)] px-2.5 text-[12px] font-medium transition-colors duration-150"
      style={{
        backgroundColor: active ? 'var(--ht-text)' : 'transparent',
        color: active ? '#fff' : 'var(--ht-text-3)',
      }}
    >
      {children}
    </button>
  )
}

export default function EmailCanvas({
  theme,
  device,
  variant,
  ctaFixed,
  legalInserted,
  selectedLayer,
  onSelectLayer,
  onSetTheme,
  onSetDevice,
  onPreview,
}: EmailCanvasProps) {
  const frameWidth = device === 'mobile' ? 390 : 600
  const glowColor = theme === 'dark' ? 'rgba(22,236,6,0.16)' : 'rgba(91,91,214,0.12)'

  return (
    <div className="scroll-area flex h-full flex-col items-center overflow-y-auto px-6 pb-16 pt-6">
      {/* Floating control bar */}
      <div
        className="sticky top-0 z-30 mb-7 flex items-center gap-1 rounded-[var(--r-full)] border p-1"
        style={{
          backgroundColor: 'var(--ht-surface)',
          borderColor: 'var(--ht-border)',
          boxShadow: 'var(--shadow-pop)',
        }}
      >
        <div className="flex items-center rounded-[var(--r-md)] p-0.5" style={{ backgroundColor: 'var(--ht-surface-2)' }}>
          <SegButton active={device === 'desktop'} onClick={() => onSetDevice('desktop')} label="Desktop preview">
            <Monitor size={14} strokeWidth={1.75} /> Desktop
          </SegButton>
          <SegButton active={device === 'mobile'} onClick={() => onSetDevice('mobile')} label="Mobile preview">
            <Smartphone size={14} strokeWidth={1.75} /> Mobile
          </SegButton>
        </div>

        <span className="mx-0.5 h-5 w-px" style={{ backgroundColor: 'var(--ht-border)' }} />

        <div className="flex items-center rounded-[var(--r-md)] p-0.5" style={{ backgroundColor: 'var(--ht-surface-2)' }}>
          <SegButton active={theme === 'light'} onClick={() => onSetTheme('light')} label="Light email">
            <Sun size={14} strokeWidth={1.75} /> Light
          </SegButton>
          <SegButton active={theme === 'dark'} onClick={() => onSetTheme('dark')} label="Dark email">
            <Moon size={14} strokeWidth={1.75} /> Dark
          </SegButton>
        </div>
      </div>

      {/* Subject / preheader caption */}
      <div className="mb-5 text-center" style={{ width: frameWidth, maxWidth: '100%' }}>
        <p className="text-[14px] font-semibold tracking-[-0.01em]" style={{ color: 'var(--ht-text)' }}>
          {email.subject}
        </p>
        <p className="mt-0.5 text-[12px]" style={{ color: 'var(--ht-text-3)' }}>
          {email.preheader}
        </p>
      </div>

      {/* The email, lit in a studio: ambient glow behind + deep lift below */}
      <div className="relative flex justify-center" style={{ width: frameWidth, maxWidth: '100%' }}>
        <div
          className="email-glow pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[118%] w-[150%] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: `radial-gradient(closest-side, ${glowColor}, ${glowColor.replace(/[\d.]+\)$/, '0.04)')} 60%, transparent 78%)`,
          }}
        />
        <div
          className="relative overflow-hidden rounded-[var(--r-2xl)] transition-[width] duration-300 ease-out"
          style={{
            width: frameWidth,
            maxWidth: '100%',
            boxShadow:
              '0 1px 1px rgba(11,18,32,.06), 0 24px 60px -22px rgba(11,18,32,.45), 0 8px 24px -12px rgba(11,18,32,.30)',
            border: '1px solid rgba(11,18,32,0.06)',
          }}
        >
          <WhoopEmail
            theme={theme}
            variant={variant}
            ctaFixed={ctaFixed}
            legalInserted={legalInserted}
            selectedLayer={selectedLayer}
            onSelectLayer={onSelectLayer}
          />
        </div>
      </div>

      {/* Selection hint + route to Preview */}
      <div className="mt-6 flex items-center gap-3 text-[12px]" style={{ color: 'var(--ht-text-3)' }}>
        <span>
          {selectedLayer ? 'Layer selected. See the Inspector.' : 'Click a region to select a layer.'}
        </span>
        <span className="h-3 w-px" style={{ backgroundColor: 'var(--ht-border-strong)' }} />
        <button
          type="button"
          onClick={onPreview}
          className="focus-ring flex items-center gap-1 font-medium transition-colors duration-150"
          style={{ color: 'var(--ht-accent)' }}
        >
          Preview across inboxes
          <ArrowRight size={13} strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}

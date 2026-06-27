import WhoopEmail from '../generate/WhoopEmail'
import { variants, type Variant } from '../../data/whoop'

type Theme = 'dark' | 'light'

interface MiniEmailProps {
  width: number
  height: number
  /** the email's natural render width before scaling (600 desktop, 390 mobile) */
  natural?: number
  theme?: Theme
  variant?: Variant
}

/**
 * A true mini-render of the Whoop email — the real component rendered at its
 * natural width and scaled down, clipped to a thumbnail height (Litmus-style).
 * Non-interactive.
 */
export default function MiniEmail({
  width,
  height,
  natural = 600,
  theme = 'dark',
  variant = variants[0],
}: MiniEmailProps) {
  const scale = width / natural
  return (
    <div className="relative overflow-hidden" style={{ width, height }}>
      <div
        className="pointer-events-none absolute left-0 top-0"
        style={{ width: natural, transform: `scale(${scale})`, transformOrigin: 'top left' }}
      >
        <WhoopEmail
          theme={theme}
          variant={variant}
          ctaFixed
          legalInserted
          selectedLayer={null}
          onSelectLayer={() => {}}
        />
      </div>
    </div>
  )
}

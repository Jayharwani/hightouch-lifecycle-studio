import { ChevronDown, ChevronsUpDown } from 'lucide-react'
import { navSetup, navStudio, type NavItem, type View } from '../data/whoop'

interface SidebarProps {
  view: View
  onNavigate: (view: View) => void
}

function NavRow({
  item,
  active,
  onClick,
}: {
  item: NavItem
  active: boolean
  onClick?: () => void
}) {
  const Icon = item.icon
  const interactive = Boolean(item.view)

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!interactive}
      aria-current={active ? 'page' : undefined}
      className="focus-ring group relative flex w-full items-center gap-2.5 rounded-[var(--r-lg)] px-2.5 py-[7px] text-[13.5px] font-medium transition-colors duration-150"
      style={{
        color: active
          ? 'var(--ht-accent)'
          : item.muted
            ? 'var(--ht-text-3)'
            : 'var(--ht-text-2)',
        backgroundColor: active ? 'var(--ht-accent-soft)' : 'transparent',
        cursor: interactive ? 'pointer' : 'default',
      }}
      onMouseEnter={(e) => {
        if (!active && interactive)
          e.currentTarget.style.backgroundColor = 'var(--ht-surface-2)'
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.backgroundColor = 'transparent'
      }}
    >
      {active && (
        <span
          className="absolute left-0 top-1/2 h-[18px] w-[2px] -translate-y-1/2 rounded-full"
          style={{ backgroundColor: 'var(--ht-accent)' }}
        />
      )}
      <Icon size={18} strokeWidth={1.5} className="shrink-0" />
      <span className="tracking-[-0.005em]">{item.label}</span>
    </button>
  )
}

export default function Sidebar({ view, onNavigate }: SidebarProps) {
  return (
    <aside
      className="flex h-full w-[248px] shrink-0 flex-col border-r"
      style={{ backgroundColor: 'var(--ht-surface)', borderColor: 'var(--ht-border)' }}
    >
      {/* Logo + workspace switcher */}
      <div className="px-4 pt-4 pb-2">
        <div className="mb-3 flex items-center gap-2 px-1">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-[var(--r-lg)]"
            style={{ backgroundColor: 'var(--ht-primary)' }}
          >
            <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
              <path
                d="M9 11.5C9 10.67 9.67 10 10.5 10H21.5C22.33 10 23 10.67 23 11.5C23 12.33 22.33 13 21.5 13H10.5C9.67 13 9 12.33 9 11.5Z"
                fill="#5b5bd6"
              />
              <path
                d="M9 16C9 15.17 9.67 14.5 10.5 14.5H17.5C18.33 14.5 19 15.17 19 16C19 16.83 18.33 17.5 17.5 17.5H10.5C9.67 17.5 9 16.83 9 16Z"
                fill="white"
                fillOpacity="0.85"
              />
              <path
                d="M9 20.5C9 19.67 9.67 19 10.5 19H14.5C15.33 19 16 19.67 16 20.5C16 21.33 15.33 22 14.5 22H10.5C9.67 22 9 21.33 9 20.5Z"
                fill="white"
                fillOpacity="0.55"
              />
            </svg>
          </div>
          <span
            className="text-[14px] font-semibold tracking-[-0.01em]"
            style={{ color: 'var(--ht-text)' }}
          >
            Hightouch
          </span>
        </div>

        <button
          type="button"
          className="focus-ring flex w-full items-center gap-2.5 rounded-[var(--r-lg)] border px-2.5 py-2 text-left transition-colors duration-150"
          style={{ borderColor: 'var(--ht-border)', backgroundColor: 'var(--ht-surface)' }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = 'var(--ht-surface-2)')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = 'var(--ht-surface)')
          }
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded-[var(--r-md)] text-[11px] font-bold tracking-tight text-white"
            style={{ backgroundColor: '#0A0A0B' }}
          >
            W
          </span>
          <span className="min-w-0 flex-1">
            <span
              className="block text-[13px] font-semibold leading-tight"
              style={{ color: 'var(--ht-text)' }}
            >
              Whoop
            </span>
            <span className="block text-[11px] leading-tight" style={{ color: 'var(--ht-text-3)' }}>
              Lifecycle workspace
            </span>
          </span>
          <ChevronsUpDown size={14} strokeWidth={1.5} style={{ color: 'var(--ht-text-3)' }} />
        </button>
      </div>

      {/* Nav groups — Preview is part of the Generation flow, so it keeps
          Generation highlighted. */}
      <nav className="scroll-area flex-1 overflow-y-auto px-3 pt-3">
        <NavGroup title="Studio">
          {navStudio.map((item) => (
            <NavRow
              key={item.id}
              item={item}
              active={item.view === view || (item.view === 'generate' && view === 'preview')}
              onClick={item.view ? () => onNavigate(item.view!) : undefined}
            />
          ))}
        </NavGroup>

        <NavGroup title="Setup">
          {navSetup.map((item) => (
            <NavRow
              key={item.id}
              item={item}
              active={item.view === view}
              onClick={item.view ? () => onNavigate(item.view!) : undefined}
            />
          ))}
        </NavGroup>
      </nav>

      {/* User chip */}
      <div className="border-t p-3" style={{ borderColor: 'var(--ht-border)' }}>
        <button
          type="button"
          className="focus-ring flex w-full items-center gap-2.5 rounded-[var(--r-lg)] px-2 py-1.5 transition-colors duration-150"
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = 'var(--ht-surface-2)')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = 'transparent')
          }
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-semibold text-white"
            style={{
              background:
                'linear-gradient(135deg, var(--ht-accent) 0%, #7b61ff 100%)',
            }}
          >
            J
          </span>
          <span className="min-w-0 flex-1 text-left">
            <span
              className="block text-[13px] font-medium leading-tight"
              style={{ color: 'var(--ht-text)' }}
            >
              Jay
            </span>
            <span className="block text-[11px] leading-tight" style={{ color: 'var(--ht-text-3)' }}>
              Creative
            </span>
          </span>
          <ChevronDown size={14} strokeWidth={1.5} style={{ color: 'var(--ht-text-3)' }} />
        </button>
      </div>
    </aside>
  )
}

function NavGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p
        className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.06em]"
        style={{ color: 'var(--ht-text-3)' }}
      >
        {title}
      </p>
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  )
}

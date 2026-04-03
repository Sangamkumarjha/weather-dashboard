import { useRef, type ReactNode } from 'react'
import { RefreshCw } from 'lucide-react'

interface Props {
  title: string
  children: ReactNode
  minWidth?: number
  onReset?: () => void
  isZoomed?: boolean
}

export function BaseChart({ title, children, minWidth = 600, onReset, isZoomed }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div className="glass-card rounded-2xl p-4 space-y-3 fade-in">
      <div className="flex items-center justify-between">
        <h3
          className="text-sm font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </h3>
        {isZoomed && onReset && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors"
            style={{ color: 'var(--accent-primary)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-primary-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--accent-primary)')}
          >
            <RefreshCw size={12} />
            Reset Zoom
          </button>
        )}
      </div>
      <p
        className="text-xs"
        style={{ color: 'var(--text-muted)' }}
      >
        Drag the brush below to zoom · Scroll horizontally to explore
      </p>
      <div ref={scrollRef} className="chart-scroll-container">
        <div style={{ minWidth }}>
          {children}
        </div>
      </div>
    </div>
  )
}

// Custom Tooltip
export function ChartTooltip({ active, payload, label, unit }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
  unit?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <p
        className="text-xs mb-2"
        style={{ color: 'var(--text-muted)' }}
      >
        {label}
      </p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span
            className="font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            {p.value}{unit}
          </span>
          <span
            className="text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            {p.name}
          </span>
        </div>
      ))}
    </div>
  )
}
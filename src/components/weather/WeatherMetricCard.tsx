import type { ReactNode } from 'react'

interface Props {
  icon: ReactNode
  label: string
  value: string | number
  unit?: string
  subtitle?: string
  colorClass?: string
}

export function WeatherMetricCard({ icon, label, value, unit, subtitle, colorClass = 'text-indigo-500' }: Props) {
  return (
    <div className="metric-card flex flex-col gap-2 fade-in">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass} bg-current/10`}>
        <span className={colorClass}>{icon}</span>
      </div>
      <p
        className="text-xs font-medium uppercase tracking-wide"
        style={{ color: 'var(--text-tertiary)' }}
      >
        {label}
      </p>
      <div className="flex items-baseline gap-1">
        <span
          className="text-2xl font-bold"
          style={{ color: 'var(--text-primary)' }}
        >
          {value}
        </span>
        {unit && (
          <span
            className="text-sm"
            style={{ color: 'var(--text-tertiary)' }}
          >
            {unit}
          </span>
        )}
      </div>
      {subtitle && (
        <p
          className="text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
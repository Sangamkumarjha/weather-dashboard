import { useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Brush,
} from 'recharts'
import { BaseChart } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'
import { formatShortDate } from '../../utils/dateUtils'

interface DataPoint { time: string; sunrise: string; sunset: string }

function timeToMinutes(timeStr: string): number {
  try {
    const d = new Date(timeStr)
    const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000)
    return ist.getUTCHours() * 60 + ist.getUTCMinutes()
  } catch { return 0 }
}

function minutesToTime(mins: number): string {
  const h = Math.floor(mins / 60) % 24
  const m = mins % 60
  const period = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${period}`
}

// Custom tooltip for sun cycle that formats minutes to time
function SunCycleTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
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
            {minutesToTime(p.value)}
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

export function HistoricalSunCycleChart({ data }: { data: DataPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  const converted = useMemo(() => data.map(d => ({
    label: formatShortDate(d.time),
    sunrise: timeToMinutes(d.sunrise),
    sunset: timeToMinutes(d.sunset),
  })), [data])

  const minW = Math.max(800, data.length * 8)
  return (
    <BaseChart title="Sunrise & Sunset (IST)" minWidth={minW} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={converted}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
            interval="preserveStartEnd"
            stroke="var(--border-default)"
          />
          <YAxis
            tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
            tickFormatter={minutesToTime}
            domain={[300, 1300]}
            width={65}
            stroke="var(--border-default)"
          />
          <Tooltip content={<SunCycleTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-tertiary)' }} />
          <Brush
            dataKey="label"
            height={24}
            stroke="#fbbf24"
            fill="rgba(251,191,36,0.1)"
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Line type="monotone" dataKey="sunrise" name="Sunrise" stroke={CHART_COLORS.sunrise} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="sunset" name="Sunset" stroke={CHART_COLORS.sunset} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
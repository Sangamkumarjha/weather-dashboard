import { useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Brush,
} from 'recharts'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'
import { formatShortDate } from '../../utils/dateUtils'

interface AQPoint { time: string; pm10: number; pm2_5: number }

// aggregate hourly → daily average
export function aggregateAQDaily(times: string[], pm10: number[], pm25: number[]): AQPoint[] {
  const map = new Map<string, { pm10: number[]; pm25: number[] }>()
  times.forEach((t, i) => {
    const day = t.split('T')[0]
    if (!map.has(day)) map.set(day, { pm10: [], pm25: [] })
    const entry = map.get(day)!
    if (pm10[i] != null) entry.pm10.push(pm10[i])
    if (pm25[i] != null) entry.pm25.push(pm25[i])
  })
  return Array.from(map.entries()).map(([time, v]) => ({
    time,
    pm10: v.pm10.length ? v.pm10.reduce((a, b) => a + b, 0) / v.pm10.length : 0,
    pm2_5: v.pm25.length ? v.pm25.reduce((a, b) => a + b, 0) / v.pm25.length : 0,
  }))
}

export function HistoricalAirQualityChart({ data }: { data: AQPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  const converted = useMemo(() => data.map(d => ({
    label: formatShortDate(d.time),
    pm10: Math.round(d.pm10 * 10) / 10,
    pm25: Math.round(d.pm2_5 * 10) / 10,
  })), [data])

  const minW = Math.max(800, data.length * 8)
  return (
    <BaseChart title="Daily Average PM10 & PM2.5" minWidth={minW} onReset={resetZoom} isZoomed={isZoomed}>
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
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            unit="μg"
            width={50}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit=" μg/m³" />} />
          <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-tertiary)' }} />
          <Brush
            dataKey="label"
            height={24}
            stroke="#f43f5e"
            fill="rgba(244,63,94,0.1)"
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Line type="monotone" dataKey="pm10" name="PM10" stroke={CHART_COLORS.pm10} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="pm25" name="PM2.5" stroke={CHART_COLORS.pm25} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
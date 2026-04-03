import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush } from 'recharts'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'
import { formatShortDate } from '../../utils/dateUtils'

interface DataPoint { time: string; precipitation_sum: number }

export function HistoricalPrecipitationChart({ data }: { data: DataPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  const converted = useMemo(() => data.map((d) => ({
    label: formatShortDate(d.time),
    precip: d.precipitation_sum ?? 0,
  })), [data])

  return (
    <BaseChart title="Daily Precipitation Total" minWidth={Math.max(800, data.length * 9)} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={converted} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
            interval="preserveStartEnd"
            stroke="var(--border-default)"
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            unit=" mm"
            width={52}
            tickLine={false}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit=" mm" />} />
          <Brush
            dataKey="label"
            height={22}
            stroke="#6366f1"
            fill="rgba(99,102,241,0.08)"
            travellerWidth={8}
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Bar dataKey="precip" name="Precipitation" fill={CHART_COLORS.precipitation} radius={[3, 3, 0, 0]} maxBarSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
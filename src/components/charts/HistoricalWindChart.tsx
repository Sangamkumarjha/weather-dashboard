import { useMemo } from 'react'
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Brush,
} from 'recharts'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'
import { formatShortDate } from '../../utils/dateUtils'
import { windDirection } from '../../utils/temperatureUtils'

interface DataPoint { time: string; wind_speed_10m_max: number; wind_direction_10m_dominant: number }

export function HistoricalWindChart({ data }: { data: DataPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  const converted = useMemo(() => data.map(d => ({
    label: formatShortDate(d.time),
    speed: d.wind_speed_10m_max,
    dir: d.wind_direction_10m_dominant,
    dirLabel: windDirection(d.wind_direction_10m_dominant),
  })), [data])

  const minW = Math.max(800, data.length * 8)
  return (
    <BaseChart title="Max Wind Speed & Direction" minWidth={minW} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={converted}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
            interval="preserveStartEnd"
            stroke="var(--border-default)"
          />
          <YAxis
            yAxisId="speed"
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            unit="km/h"
            width={55}
            stroke="var(--border-default)"
          />
          <YAxis
            yAxisId="dir"
            orientation="right"
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            unit="°"
            width={45}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit=" km/h" />} />
          <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-tertiary)' }} />
          <Brush
            dataKey="label"
            height={24}
            stroke="#10b981"
            fill="rgba(16,185,129,0.1)"
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Bar yAxisId="speed" dataKey="speed" name="Max Wind Speed" fill={CHART_COLORS.wind} radius={[2, 2, 0, 0]} maxBarSize={16} opacity={0.8} />
          <Line yAxisId="dir" type="monotone" dataKey="dir" name="Wind Direction" stroke="var(--text-muted)" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
        </ComposedChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Brush,
} from 'recharts'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'

interface DataPoint { label: string; pm10: number; pm25: number }

export function HourlyPMChart({ data }: { data: DataPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  return (
    <BaseChart title="PM10 & PM2.5 Combined" minWidth={Math.max(600, data.length * 40)} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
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
          <Line type="monotone" dataKey="pm10" name="PM10" stroke={CHART_COLORS.pm10} strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="pm25" name="PM2.5" stroke={CHART_COLORS.pm25} strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
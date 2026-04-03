import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush,
} from 'recharts'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'

interface DataPoint { label: string; precip: number }

export function HourlyPrecipitationChart({ data }: { data: DataPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  return (
    <BaseChart title="Precipitation" minWidth={Math.max(600, data.length * 40)} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            stroke="var(--border-default)"
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            unit="mm"
            width={45}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit="mm" />} />
          <Brush
            dataKey="label"
            height={24}
            stroke="#6366f1"
            fill="rgba(99,102,241,0.1)"
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Bar dataKey="precip" name="Precipitation" fill={CHART_COLORS.precipitation} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
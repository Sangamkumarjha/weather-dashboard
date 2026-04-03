import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush,
} from 'recharts'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'

interface DataPoint { label: string; visibility: number }

export function HourlyVisibilityChart({ data }: { data: DataPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  return (
    <BaseChart title="Visibility" minWidth={Math.max(600, data.length * 40)} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="visGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.visibility} stopOpacity={0.3} />
              <stop offset="95%" stopColor={CHART_COLORS.visibility} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            stroke="var(--border-default)"
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            unit="km"
            width={45}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit="km" />} />
          <Brush
            dataKey="label"
            height={24}
            stroke="#8b5cf6"
            fill="rgba(139,92,246,0.1)"
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Area
            type="monotone"
            dataKey="visibility"
            name="Visibility"
            stroke={CHART_COLORS.visibility}
            fill="url(#visGrad)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
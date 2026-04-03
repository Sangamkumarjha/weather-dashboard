import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush,
} from 'recharts'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'

interface DataPoint { label: string; humidity: number }

export function HourlyHumidityChart({ data }: { data: DataPoint[] }) {
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)
  return (
    <BaseChart title="Relative Humidity" minWidth={Math.max(600, data.length * 40)} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.humidity} stopOpacity={0.3} />
              <stop offset="95%" stopColor={CHART_COLORS.humidity} stopOpacity={0} />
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
            unit="%"
            domain={[0, 100]}
            width={40}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit="%" />} />
          <Brush
            dataKey="label"
            height={24}
            stroke="#06b6d4"
            fill="rgba(6,182,212,0.1)"
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Area
            type="monotone"
            dataKey="humidity"
            name="Humidity"
            stroke={CHART_COLORS.humidity}
            fill="url(#humGrad)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
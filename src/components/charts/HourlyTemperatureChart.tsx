import { useContext, useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Brush,
} from 'recharts'
import { UnitContext } from '../../context/UnitContext'
import { convertTemp, tempLabel } from '../../utils/temperatureUtils'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'

interface DataPoint { label: string; temp: number }

export function HourlyTemperatureChart({ data }: { data: DataPoint[] }) {
  const { unit } = useContext(UnitContext)
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)

  const converted = useMemo(() =>
    data.map(d => ({ ...d, temp: convertTemp(d.temp, unit) })),
    [data, unit]
  )

  return (
    <BaseChart title="Temperature" minWidth={Math.max(600, data.length * 40)} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={converted}>
          <defs>
            <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.temperature} stopOpacity={0.3} />
              <stop offset="95%" stopColor={CHART_COLORS.temperature} stopOpacity={0} />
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
            unit={tempLabel(unit)}
            width={50}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit={tempLabel(unit)} />} />
          <Brush
            dataKey="label"
            height={24}
            stroke="#6366f1"
            fill="rgba(99,102,241,0.1)"
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Area
            type="monotone"
            dataKey="temp"
            name="Temperature"
            stroke={CHART_COLORS.temperature}
            fill="url(#tempGrad)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
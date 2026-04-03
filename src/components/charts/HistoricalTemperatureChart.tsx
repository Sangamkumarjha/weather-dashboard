import { useContext, useMemo } from 'react'
import {
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Brush,
} from 'recharts'
import { UnitContext } from '../../context/UnitContext'
import { convertTemp, tempLabel } from '../../utils/temperatureUtils'
import { BaseChart, ChartTooltip } from './BaseChart'
import { useChartZoom } from '../../hooks/useChartZoom'
import { CHART_COLORS } from '../../utils/constants'
import { formatShortDate } from '../../utils/dateUtils'

interface DataPoint { time: string; max: number; min: number; mean: number }

export function HistoricalTemperatureChart({ data }: { data: DataPoint[] }) {
  const { unit } = useContext(UnitContext)
  const { zoom, handleBrushChange, resetZoom, isZoomed } = useChartZoom(data.length)

  const converted = useMemo(() => data.map((d) => ({
    label: formatShortDate(d.time),
    max:  convertTemp(d.max, unit),
    min:  convertTemp(d.min, unit),
    mean: convertTemp(d.mean, unit),
  })), [data, unit])

  return (
    <BaseChart title="Temperature — Max / Mean / Min" minWidth={Math.max(800, data.length * 9)} onReset={resetZoom} isZoomed={isZoomed}>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={converted} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
            interval="preserveStartEnd"
            stroke="var(--border-default)"
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
            unit={tempLabel(unit)}
            width={52}
            tickLine={false}
            stroke="var(--border-default)"
          />
          <Tooltip content={<ChartTooltip unit={tempLabel(unit)} />} />
          <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-tertiary)' }} />
          <Brush
            dataKey="label"
            height={22}
            stroke="#f97316"
            fill="rgba(249,115,22,0.08)"
            travellerWidth={8}
            startIndex={zoom.startIndex}
            endIndex={zoom.endIndex}
            onChange={handleBrushChange}
          />
          <Area type="monotone" dataKey="max" name="Max" stroke={CHART_COLORS.tempMax} fill="#ef444418" strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="min" name="Min" stroke={CHART_COLORS.tempMin} fill="#3b82f618" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="mean" name="Mean" stroke={CHART_COLORS.tempMean} strokeWidth={2.5} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </BaseChart>
  )
}
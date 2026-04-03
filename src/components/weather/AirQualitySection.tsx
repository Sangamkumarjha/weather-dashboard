import { useMemo } from 'react'
import type { HourlyAirQualityData } from '../../types'
import { aqiColor, aqiLabel } from '../../utils/temperatureUtils'
import { Wind } from 'lucide-react'

interface Props {
  hourly: HourlyAirQualityData
  date: string
}

function getFirst(arr: number[], times: string[], date: string): number {
  const idx = times.findIndex(t => t.startsWith(date))
  return idx !== -1 ? arr[idx] ?? 0 : arr[0] ?? 0
}

export function AirQualitySection({ hourly, date }: Props) {
  const vals = useMemo(() => ({
    aqi: getFirst(hourly.european_aqi, hourly.time, date),
    pm10: getFirst(hourly.pm10, hourly.time, date),
    pm25: getFirst(hourly.pm2_5, hourly.time, date),
    co: getFirst(hourly.carbon_monoxide, hourly.time, date),
    co2: getFirst(hourly.carbon_dioxide, hourly.time, date),
    no2: getFirst(hourly.nitrogen_dioxide, hourly.time, date),
    so2: getFirst(hourly.sulphur_dioxide, hourly.time, date),
  }), [hourly, date])

  const color = aqiColor(vals.aqi)
  const label = aqiLabel(vals.aqi)

  return (
    <div className="space-y-4">
      {/* AQI Banner */}
      <div
        className="rounded-2xl p-5 flex items-center justify-between"
        style={{ background: `${color}18`, border: `1.5px solid ${color}40` }}
      >
        <div>
          <p
            className="text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            Air Quality Index
          </p>
          <p className="text-4xl font-bold mt-1" style={{ color }}>{vals.aqi}</p>
          <p className="text-sm font-semibold mt-0.5" style={{ color }}>{label}</p>
        </div>
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: `${color}20` }}
        >
          <Wind size={28} style={{ color }} />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'PM10', value: vals.pm10.toFixed(1), unit: 'μg/m³' },
          { label: 'PM2.5', value: vals.pm25.toFixed(1), unit: 'μg/m³' },
          { label: 'CO', value: (vals.co / 1000).toFixed(2), unit: 'mg/m³' },
          { label: 'CO₂', value: vals.co2.toFixed(0), unit: 'ppm' },
          { label: 'NO₂', value: vals.no2.toFixed(1), unit: 'μg/m³' },
          { label: 'SO₂', value: vals.so2.toFixed(1), unit: 'μg/m³' },
        ].map((m) => (
          <div key={m.label} className="glass-card rounded-xl p-3 text-center">
            <p
              className="text-xs font-medium"
              style={{ color: 'var(--text-tertiary)' }}
            >
              {m.label}
            </p>
            <p
              className="text-xl font-bold mt-1"
              style={{ color: 'var(--text-primary)' }}
            >
              {m.value}
            </p>
            <p
              className="text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              {m.unit}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
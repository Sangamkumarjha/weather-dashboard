// Re-export — hourly data already comes with useCurrentWeather
// This hook extracts & filters hourly data for a specific date
import { useMemo } from 'react'
import type { WeatherApiResponse } from '../types'
import { filterHourlyByDate } from '../utils/dateUtils'
import { formatHour } from '../utils/dateUtils'

export function useHourlyForecast(data: WeatherApiResponse | undefined, date: string) {
  return useMemo(() => {
    if (!data?.hourly) return null
    const h = data.hourly
    const { times, values: temps } = filterHourlyByDate(h.time, h.temperature_2m, date)
    const { values: humidity } = filterHourlyByDate(h.time, h.relative_humidity_2m, date)
    const { values: precip } = filterHourlyByDate(h.time, h.precipitation, date)
    const { values: wind } = filterHourlyByDate(h.time, h.wind_speed_10m, date)
    const { values: visibility } = filterHourlyByDate(h.time, h.visibility, date)

    return times.map((t, i) => ({
      time: t,
      label: formatHour(t),
      temp: temps[i],
      humidity: humidity[i],
      precip: precip[i],
      wind: wind[i],
      visibility: Math.round((visibility[i] ?? 0) / 1000), // m → km
    }))
  }, [data, date])
}
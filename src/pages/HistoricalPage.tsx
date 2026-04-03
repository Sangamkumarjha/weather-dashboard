import { useState, useMemo, lazy, Suspense } from 'react'
import { useGeolocation } from '../hooks/useGeolocation'
import { useHistoricalWeather } from '../hooks/useHistoricalWeather'
import { useHistoricalAirQuality } from '../hooks/useHistoricalAirQuality'
import { useDebounce } from '../hooks/useDebounce'
import { ErrorState } from '../components/common/ErrorState'
import { ChartSkeleton } from '../components/common/LoadingSkeleton'
import { defaultStartDate, todayISO, daysBetween } from '../utils/dateUtils'
import { MAX_HISTORICAL_DAYS } from '../utils/constants'
import { Calendar, AlertCircle } from 'lucide-react'
import { aggregateAQDaily } from '../components/charts/HistoricalAirQualityChart'

const HistoricalTemperatureChart = lazy(() => import('../components/charts/HistoricalTemperatureChart').then(m => ({ default: m.HistoricalTemperatureChart })))
const HistoricalSunCycleChart    = lazy(() => import('../components/charts/HistoricalSunCycleChart').then(m => ({ default: m.HistoricalSunCycleChart })))
const HistoricalPrecipitationChart = lazy(() => import('../components/charts/HistoricalPrecipitationChart').then(m => ({ default: m.HistoricalPrecipitationChart })))
const HistoricalWindChart        = lazy(() => import('../components/charts/HistoricalWindChart').then(m => ({ default: m.HistoricalWindChart })))
const HistoricalAirQualityChart  = lazy(() => import('../components/charts/HistoricalAirQualityChart').then(m => ({ default: m.HistoricalAirQualityChart })))

export default function HistoricalPage() {
  const { state: geoState, coords } = useGeolocation()
  const [startDate, setStartDate] = useState(defaultStartDate())
  const [endDate, setEndDate] = useState(todayISO())

  const debouncedStart = useDebounce(startDate, 600)
  const debouncedEnd   = useDebounce(endDate, 600)

  const days = daysBetween(debouncedStart, debouncedEnd)
  const isRangeValid = days >= 1 && days <= MAX_HISTORICAL_DAYS

  const { data: histData, isLoading: hLoading, error: hError, refetch } = useHistoricalWeather(
    isRangeValid ? coords : null, debouncedStart, debouncedEnd
  )
  const { data: aqData, isLoading: aqLoading } = useHistoricalAirQuality(
    isRangeValid ? coords : null, debouncedStart, debouncedEnd
  )

  // Build daily air quality aggregated
  const aqDaily = useMemo(() => {
    if (!aqData?.hourly) return []
    return aggregateAQDaily(aqData.hourly.time, aqData.hourly.pm10, aqData.hourly.pm2_5)
  }, [aqData])

  // Build daily weather data points
  const dailyPoints = useMemo(() => {
    if (!histData?.daily) return []
    const d = histData.daily
    return d.time.map((t: string, i: number) => ({
      time: t,
      max: d.temperature_2m_max[i],
      min: d.temperature_2m_min[i],
      mean: d.temperature_2m_mean[i],
      sunrise: d.sunrise[i],
      sunset: d.sunset[i],
      precipitation_sum: d.precipitation_sum[i],
      wind_speed_10m_max: d.wind_speed_10m_max[i],
      wind_direction_10m_dominant: d.wind_direction_10m_dominant[i],
    }))
  }, [histData])

  if (geoState.status === 'loading') {
    return <div className="max-w-7xl mx-auto px-4 py-10"><ChartSkeleton height={400} /></div>
  }

  if (geoState.status === 'error') {
    return <div className="max-w-7xl mx-auto px-4 py-10"><ErrorState message={geoState.message} /></div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div>
        <h1
          className="text-2xl font-bold fade-in"
          style={{ color: 'var(--text-primary)' }}
        >
          Historical Weather
        </h1>
        <p
          className="text-sm mt-1"
          style={{ color: 'var(--text-tertiary)' }}
        >
          Select a date range (max 2 years)
        </p>
      </div>

      {/* Date Range Picker */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-4 fade-in">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-indigo-500" />
          <span
            className="text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            From
          </span>
          <input
            type="date"
            value={startDate}
            max={endDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="input-field px-3 py-1.5 rounded-lg text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            To
          </span>
          <input
            type="date"
            value={endDate}
            min={startDate}
            max={todayISO()}
            onChange={(e) => setEndDate(e.target.value)}
            className="input-field px-3 py-1.5 rounded-lg text-sm"
          />
        </div>
        <div className="ml-auto">
          <span
            className={`text-sm font-medium px-3 py-1 rounded-full ${
              !isRangeValid ? 'badge-danger' : 'badge-success'
            }`}
          >
            {days} days selected
          </span>
        </div>
      </div>

      {/* Range error */}
      {!isRangeValid && days > MAX_HISTORICAL_DAYS && (
        <div
          className="flex items-center gap-2 rounded-xl p-3 text-sm"
          style={{
            color: 'var(--danger)',
            background: 'var(--danger-bg)',
            border: '1px solid var(--danger-border)',
          }}
        >
          <AlertCircle size={16} />
          Maximum range is 2 years ({MAX_HISTORICAL_DAYS} days). Please reduce the range.
        </div>
      )}

      {/* Charts */}
      {hError && <ErrorState message={(hError as Error).message} onRetry={() => refetch()} />}

      {isRangeValid && (
        <div className="space-y-4">
          <Suspense fallback={<><ChartSkeleton /><ChartSkeleton /><ChartSkeleton /></>}>
            {hLoading ? (
              <><ChartSkeleton /><ChartSkeleton /><ChartSkeleton /><ChartSkeleton /></>
            ) : dailyPoints.length > 0 && (
              <>
                <HistoricalTemperatureChart data={dailyPoints} />
                <HistoricalSunCycleChart data={dailyPoints} />
                <HistoricalPrecipitationChart data={dailyPoints} />
                <HistoricalWindChart data={dailyPoints} />
              </>
            )}
            {aqLoading ? <ChartSkeleton /> : aqDaily.length > 0 && (
              <HistoricalAirQualityChart data={aqDaily} />
            )}
          </Suspense>
        </div>
      )}
    </div>
  )
}
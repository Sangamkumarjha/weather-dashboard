import { useState, useContext, useMemo, lazy, Suspense, useCallback } from 'react'
import { useGeolocation } from '../hooks/useGeolocation'
import { useCurrentWeather } from '../hooks/useCurrentWeather'
import { useAirQuality } from '../hooks/useAirQuality'
import { UnitContext } from '../context/UnitContext'
import { ErrorState } from '../components/common/ErrorState'
import { MetricGridSkeleton, ChartSkeleton } from '../components/common/LoadingSkeleton'
import { WeatherMetricCard } from '../components/weather/WeatherMetricCard'
import { AirQualitySection } from '../components/weather/AirQualitySection'
import { todayISO, formatTime, formatDate, filterHourlyByDate, formatHour } from '../utils/dateUtils'
import { convertTemp, tempLabel, windDirection } from '../utils/temperatureUtils'
import { WMO_CODES } from '../utils/constants'
import {
  Thermometer, Droplets, Wind, Sun, Sunset, CloudRain,
  Gauge, Calendar, MapPin, ChevronLeft, ChevronRight,
  RefreshCw, Navigation, TrendingUp, TrendingDown,
} from 'lucide-react'

// Lazy load charts
const HourlyTemperatureChart = lazy(() =>
  import('../components/charts/HourlyTemperatureChart').then(m => ({ default: m.HourlyTemperatureChart }))
)
const HourlyHumidityChart = lazy(() =>
  import('../components/charts/HourlyHumidityChart').then(m => ({ default: m.HourlyHumidityChart }))
)
const HourlyPrecipitationChart = lazy(() =>
  import('../components/charts/HourlyPrecipitationChart').then(m => ({ default: m.HourlyPrecipitationChart }))
)
const HourlyVisibilityChart = lazy(() =>
  import('../components/charts/HourlyVisibilityChart').then(m => ({ default: m.HourlyVisibilityChart }))
)
const HourlyWindSpeedChart = lazy(() =>
  import('../components/charts/HourlyWindSpeedChart').then(m => ({ default: m.HourlyWindSpeedChart }))
)
const HourlyPMChart = lazy(() =>
  import('../components/charts/HourlyPMChart').then(m => ({ default: m.HourlyPMChart }))
)

export default function CurrentWeatherPage() {
  const { state: geoState, coords } = useGeolocation()
  const [selectedDate, setSelectedDate] = useState(todayISO())
  const { unit } = useContext(UnitContext)

  const {
    data: weatherData,
    isLoading: wLoading,
    error: wError,
    refetch: wRefetch,
    isFetching: wFetching,
  } = useCurrentWeather(coords, selectedDate)

  const { data: aqData, isLoading: aqLoading } = useAirQuality(coords, selectedDate)

  const isToday = selectedDate === todayISO()

  const hourlyChartData = useMemo(() => {
    if (!weatherData?.hourly) return []
    const h = weatherData.hourly
    const { times } = filterHourlyByDate(h.time, h.temperature_2m, selectedDate)
    return times.map((t) => {
      const idx = h.time.indexOf(t)
      return {
        label: formatHour(t),
        temp: h.temperature_2m[idx] ?? 0,
        humidity: h.relative_humidity_2m[idx] ?? 0,
        precip: h.precipitation[idx] ?? 0,
        wind: h.wind_speed_10m[idx] ?? 0,
        visibility: Math.round((h.visibility[idx] ?? 0) / 1000),
      }
    })
  }, [weatherData, selectedDate])

  const hourlyPMData = useMemo(() => {
    if (!aqData?.hourly) return []
    const h = aqData.hourly
    return h.time
      .map((t: string, i: number) => ({
        label: formatHour(t),
        pm10: h.pm10[i] ?? 0,
        pm25: h.pm2_5[i] ?? 0,
      }))
      .filter((d: { label: string }) => d.label !== '')
  }, [aqData])

  const daily = weatherData?.daily
  const current = weatherData?.current

  const prevDate = useCallback(() => {
    const d = new Date(selectedDate)
    d.setDate(d.getDate() - 1)
    setSelectedDate(d.toISOString().split('T')[0])
  }, [selectedDate])

  const nextDate = useCallback(() => {
    if (isToday) return
    const d = new Date(selectedDate)
    d.setDate(d.getDate() + 1)
    setSelectedDate(d.toISOString().split('T')[0])
  }, [selectedDate, isToday])

  const goToToday = useCallback(() => {
    setSelectedDate(todayISO())
  }, [])

  // Loading State
  if (geoState.status === 'loading') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
        <div className="space-y-2">
          <div className="h-4 skeleton rounded-lg w-36" />
          <div className="h-8 skeleton rounded-xl w-56" />
          <div className="h-4 skeleton rounded-lg w-44" />
        </div>
        <div className="h-40 sm:h-36 skeleton rounded-2xl" />
        <MetricGridSkeleton />
      </div>
    )
  }

  // Geo Error
  if (geoState.status === 'error') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ErrorState message={geoState.message} />
      </div>
    )
  }

  // Weather Error
  if (wError) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ErrorState message={(wError as Error).message} onRetry={() => wRefetch()} />
      </div>
    )
  }

  const weatherCode = daily?.weather_code?.[0] ?? 0
  const wmoInfo = WMO_CODES[weatherCode] || { label: 'Unknown', icon: '🌡️' }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-5 sm:space-y-6">

      {/* ═══════════ HEADER ═══════════ */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="fade-in min-w-0 flex-1">
          {/* Location */}
          <div className="flex items-center gap-2 text-xs sm:text-sm mb-1.5">
            <MapPin size={13} className="shrink-0 text-indigo-500" />
            <span className="truncate font-medium" style={{ color: 'var(--text-tertiary)' }}>
              {coords?.latitude.toFixed(2)}°N, {coords?.longitude.toFixed(2)}°E
            </span>
            {isToday && (
              <span className="flex items-center gap-1.5 ml-1 px-2 py-0.5 rounded-full"
                    style={{ background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
                <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: 'var(--success)' }} />
                <span className="text-xs font-semibold" style={{ color: 'var(--success)' }}>Live</span>
              </span>
            )}
          </div>

          {/* Weather Title */}
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold truncate"
              style={{ color: 'var(--text-primary)' }}>
            {wmoInfo.icon}{' '}
            <span>{wmoInfo.label}</span>
          </h1>

          {/* Date */}
          <p className="text-xs sm:text-sm mt-1 font-medium" style={{ color: 'var(--text-tertiary)' }}>
            {formatDate(selectedDate)}
          </p>
        </div>

        {/* Date Controls */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {/* Date Navigator */}
          <div className="flex items-center gap-1 glass-card rounded-xl p-1 sm:p-1.5">
            <button
              onClick={prevDate}
              aria-label="Previous day"
              className="p-1.5 sm:p-2 rounded-lg transition-colors active:scale-90 cursor-pointer
                         hover:bg-(--bg-secondary)"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-1.5 px-1.5 sm:px-2">
              <Calendar size={13} className="text-indigo-500 shrink-0 hidden sm:block" />
              <input
                type="date"
                value={selectedDate}
                max={todayISO()}
                onChange={(e) => setSelectedDate(e.target.value)}
                aria-label="Select date"
                className="text-xs sm:text-sm bg-transparent border-none outline-none cursor-pointer
                           min-w-27.5 sm:min-w-32.5 font-medium"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            <button
              onClick={nextDate}
              disabled={isToday}
              aria-label="Next day"
              className="p-1.5 sm:p-2 rounded-lg transition-colors active:scale-90 cursor-pointer
                         hover:bg-(--bg-secondary)
                         disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Today button */}
          {!isToday && (
            <button
              onClick={goToToday}
              className="btn-secondary px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold
                         transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap shadow-sm"
              style={{
                background: 'var(--info-bg)',
                color: 'var(--info)',
                border: '1px solid var(--info-border)',
              }}
            >
              Today
            </button>
          )}

          {/* Refresh */}
          <button
            onClick={() => wRefetch()}
            disabled={wFetching}
            aria-label="Refresh weather data"
            className="p-2 rounded-xl glass-card transition-all duration-200 active:scale-90
                       disabled:opacity-50 cursor-pointer shadow-sm"
            style={{ color: 'var(--text-tertiary)' }}
          >
            <RefreshCw size={15} className={wFetching ? 'animate-spin' : ''} />
          </button>
        </div>
      </header>

      {/* ═══════════ HERO TEMPERATURE CARD ═══════════ */}
      {wLoading ? (
        <div className="h-40 sm:h-36 skeleton rounded-2xl" />
      ) : (
        <div className="hero-card rounded-2xl p-5 sm:p-6 lg:p-8 fade-in scale-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 justify-between">
            {/* Main Temperature */}
            <div className="space-y-1">
              <div className="flex items-end gap-2">
                <p className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-none tracking-tight"
                   style={{ color: 'var(--text-primary)' }}>
                  {current ? convertTemp(current.temperature_2m, unit) : '--'}
                </p>
                <span className="text-2xl sm:text-3xl font-medium mb-1 sm:mb-1.5"
                      style={{ color: 'var(--text-muted)' }}>
                  {tempLabel(unit)}
                </span>
              </div>
              <p className="text-sm sm:text-base flex items-center gap-1.5"
                 style={{ color: 'var(--text-tertiary)' }}>
                <Thermometer size={14} className="shrink-0 text-indigo-500" />
                Feels like{' '}
                <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {current ? convertTemp(current.apparent_temperature, unit) : '--'}
                  {tempLabel(unit)}
                </span>
              </p>
            </div>

            {/* Max / Min Cards */}
            <div className="flex gap-3 sm:gap-4">
              {/* Max Temp */}
              <div className="text-center p-3 sm:p-4 rounded-xl min-w-18 sm:min-w-20 shadow-sm stat-pill-red">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp size={12} className="text-red-500" />
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-red-600 dark:text-red-400">
                    Max
                  </p>
                </div>
                <p className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
                  {daily ? convertTemp(daily.temperature_2m_max[0], unit) : '--'}
                  <span className="text-sm font-normal">{tempLabel(unit)}</span>
                </p>
              </div>

              {/* Min Temp */}
              <div className="text-center p-3 sm:p-4 rounded-xl min-w-18 sm:min-w-20 shadow-sm stat-pill-blue">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingDown size={12} className="text-blue-500" />
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400">
                    Min
                  </p>
                </div>
                <p className="text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400">
                  {daily ? convertTemp(daily.temperature_2m_min[0], unit) : '--'}
                  <span className="text-sm font-normal">{tempLabel(unit)}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Wind Info Bar */}
          {current && (
            <div className="mt-4 pt-4 flex items-center gap-4 text-sm flex-wrap"
                 style={{ borderTop: '1px solid var(--border-default)' }}>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                    style={{ background: 'var(--bg-secondary)' }}>
                <Navigation
                  size={13}
                  className="text-emerald-500"
                  style={{ transform: `rotate(${current.wind_direction_10m}deg)` }}
                />
                <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                  Wind {windDirection(current.wind_direction_10m)}
                </span>
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                    style={{ background: 'var(--bg-secondary)' }}>
                <Wind size={13} className="text-emerald-500" />
                <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {current.wind_speed_10m?.toFixed(1) ?? '--'} km/h
                </span>
              </span>
            </div>
          )}
        </div>
      )}

      {/* ═══════════ METRIC CARDS GRID ═══════════ */}
      {wLoading ? (
        <MetricGridSkeleton />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="fade-in fade-in-delay-1">
            <WeatherMetricCard
              icon={<Droplets size={16} />}
              label="Humidity"
              value={current?.relative_humidity_2m ?? '--'}
              unit="%"
              colorClass="text-cyan-600 dark:text-cyan-400"
            />
          </div>
          <div className="fade-in fade-in-delay-2">
            <WeatherMetricCard
              icon={<CloudRain size={16} />}
              label="Precipitation"
              value={current?.precipitation ?? '--'}
              unit="mm"
              colorClass="text-indigo-600 dark:text-indigo-400"
            />
          </div>
          <div className="fade-in fade-in-delay-3">
            <WeatherMetricCard
              icon={<Gauge size={16} />}
              label="UV Index"
              value={daily?.uv_index_max?.[0]?.toFixed(1) ?? '--'}
              colorClass="text-amber-600 dark:text-amber-400"
            />
          </div>
          <div className="fade-in fade-in-delay-4">
            <WeatherMetricCard
              icon={<Sun size={16} />}
              label="Sunrise"
              value={daily?.sunrise?.[0] ? formatTime(daily.sunrise[0]) : '--'}
              colorClass="text-orange-600 dark:text-orange-400"
            />
          </div>
          <div className="fade-in fade-in-delay-5">
            <WeatherMetricCard
              icon={<Sunset size={16} />}
              label="Sunset"
              value={daily?.sunset?.[0] ? formatTime(daily.sunset[0]) : '--'}
              colorClass="text-pink-600 dark:text-pink-400"
            />
          </div>
          <div className="fade-in fade-in-delay-6">
            <WeatherMetricCard
              icon={<Wind size={16} />}
              label="Wind Speed"
              value={daily?.wind_speed_10m_max?.[0]?.toFixed(1) ?? '--'}
              unit="km/h"
              subtitle={current ? windDirection(current.wind_direction_10m) : ''}
              colorClass="text-emerald-600 dark:text-emerald-400"
            />
          </div>
          <div className="fade-in fade-in-delay-5">
            <WeatherMetricCard
              icon={<CloudRain size={16} />}
              label="Precip. Chance"
              value={daily?.precipitation_probability_max?.[0] ?? '--'}
              unit="%"
              colorClass="text-blue-600 dark:text-blue-400"
            />
          </div>
          <div className="fade-in fade-in-delay-6">
            <WeatherMetricCard
              icon={<Thermometer size={16} />}
              label="Feels Like"
              value={current ? convertTemp(current.apparent_temperature, unit) : '--'}
              unit={tempLabel(unit)}
              colorClass="text-rose-600 dark:text-rose-400"
            />
          </div>
        </div>
      )}

      {/* ═══════════ AIR QUALITY ═══════════ */}
      {aqLoading ? (
        <ChartSkeleton height={160} />
      ) : (
        aqData?.hourly && (
          <section className="fade-in fade-in-delay-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-1 h-5 rounded-full bg-linear-to-b from-emerald-400 to-emerald-600" />
              <h2 className="section-title">
                Air Quality
              </h2>
            </div>
            <AirQualitySection hourly={aqData.hourly} date={selectedDate} />
          </section>
        )
      )}

      {/* ═══════════ HOURLY FORECAST CHARTS ═══════════ */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-1 h-5 rounded-full bg-linear-to-b from-indigo-400 to-indigo-600" />
          <h2 className="section-title">
            Hourly Forecast
          </h2>
          {hourlyChartData.length > 0 && (
            <span className="badge badge-neutral text-xs ml-1">
              {hourlyChartData.length} hours
            </span>
          )}
        </div>

        {wLoading ? (
          <div className="space-y-4">
            <ChartSkeleton />
            <ChartSkeleton />
            <ChartSkeleton />
          </div>
        ) : hourlyChartData.length > 0 ? (
          <Suspense
            fallback={
              <div className="space-y-4">
                <ChartSkeleton />
                <ChartSkeleton />
                <ChartSkeleton />
              </div>
            }
          >
            <div className="space-y-4">
              <div className="fade-in fade-in-delay-1">
                <HourlyTemperatureChart data={hourlyChartData} />
              </div>
              <div className="fade-in fade-in-delay-2">
                <HourlyHumidityChart data={hourlyChartData} />
              </div>
              <div className="fade-in fade-in-delay-3">
                <HourlyPrecipitationChart data={hourlyChartData} />
              </div>
              <div className="fade-in fade-in-delay-4">
                <HourlyVisibilityChart data={hourlyChartData} />
              </div>
              <div className="fade-in fade-in-delay-5">
                <HourlyWindSpeedChart data={hourlyChartData} />
              </div>
            </div>
          </Suspense>
        ) : (
          !wLoading && (
            <div className="glass-card rounded-2xl p-8 sm:p-12 text-center shadow-sm">
              <CloudRain size={32} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--text-tertiary)' }}>
                No hourly data available for this date
              </p>
            </div>
          )
        )}

        {/* PM Chart */}
        {aqLoading ? (
          <ChartSkeleton />
        ) : (
          hourlyPMData.length > 0 && (
            <Suspense fallback={<ChartSkeleton />}>
              <div className="fade-in fade-in-delay-6">
                <HourlyPMChart data={hourlyPMData} />
              </div>
            </Suspense>
          )
        )}
      </section>
    </div>
  )
}
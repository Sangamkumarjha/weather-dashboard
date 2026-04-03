// ─── Location ───────────────────────────────────────────────────────────────
export interface Coordinates {
  latitude: number
  longitude: number
}

// ─── Current Weather ─────────────────────────────────────────────────────────
export interface CurrentWeatherData {
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  precipitation: number
  weather_code: number
  wind_speed_10m: number
  wind_direction_10m: number
  uv_index: number
  is_day: number
}

export interface DailyWeatherData {
  time: string[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  sunrise: string[]
  sunset: string[]
  precipitation_sum: number[]
  precipitation_probability_max: number[]
  wind_speed_10m_max: number[]
  wind_direction_10m_dominant: number[]
  uv_index_max: number[]
  weather_code: number[]
}

export interface HourlyWeatherData {
  time: string[]
  temperature_2m: number[]
  relative_humidity_2m: number[]
  precipitation_probability: number[]
  precipitation: number[]
  wind_speed_10m: number[]
  visibility: number[]
  uv_index: number[]
}

export interface WeatherApiResponse {
  current: CurrentWeatherData
  daily: DailyWeatherData
  hourly: HourlyWeatherData
  timezone: string
  latitude: number
  longitude: number
}

// ─── Air Quality ─────────────────────────────────────────────────────────────
export interface HourlyAirQualityData {
  time: string[]
  pm10: number[]
  pm2_5: number[]
  carbon_monoxide: number[]
  carbon_dioxide: number[]
  nitrogen_dioxide: number[]
  sulphur_dioxide: number[]
  european_aqi: number[]
}

export interface AirQualityApiResponse {
  hourly: HourlyAirQualityData
  latitude: number
  longitude: number
}

// ─── Historical ──────────────────────────────────────────────────────────────
export interface HistoricalDailyData {
  time: string[]
  temperature_2m_max: number[]
  temperature_2m_min: number[]
  temperature_2m_mean: number[]
  sunrise: string[]
  sunset: string[]
  precipitation_sum: number[]
  wind_speed_10m_max: number[]
  wind_direction_10m_dominant: number[]
  weather_code: number[]
}

export interface HistoricalAirQualityData {
  time: string[]
  pm10: number[]
  pm2_5: number[]
}

// ─── Processed / Chart-ready ─────────────────────────────────────────────────
export interface HourlyChartPoint {
  time: string
  label: string
  value: number
  value2?: number
}

export interface DailyChartPoint {
  date: string
  label: string
  max?: number
  min?: number
  mean?: number
  value?: number
  value2?: number
  sunrise?: string
  sunset?: string
  direction?: number
}

// ─── Geolocation ─────────────────────────────────────────────────────────────
export type GeoState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; coords: Coordinates }
  | { status: 'error'; message: string }

// ─── Theme / Unit ─────────────────────────────────────────────────────────────
export type Theme = 'light' | 'dark'
export type Unit = 'celsius' | 'fahrenheit'
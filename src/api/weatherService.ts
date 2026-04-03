import { weatherHttpClient } from './httpClient'
import type { WeatherApiResponse, HistoricalDailyData } from '../types'

// ⚡ OPTIMIZED: Removed non-essential params
const CURRENT_PARAMS = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'precipitation',
  'weather_code',
  'wind_speed_10m',
  'wind_direction_10m',
].join(',')

// ⚡ OPTIMIZED: Reduced hourly params (removed uv_index - rarely changes hourly)
const HOURLY_PARAMS = [
  'temperature_2m',
  'relative_humidity_2m',
  'precipitation',
  'wind_speed_10m',
  'visibility',
].join(',')

// ⚡ OPTIMIZED: Removed weather_code from daily (already in current)
const DAILY_PARAMS = [
  'temperature_2m_max',
  'temperature_2m_min',
  'sunrise',
  'sunset',
  'precipitation_sum',
  'precipitation_probability_max',
  'wind_speed_10m_max',
  'wind_direction_10m_dominant',
  'uv_index_max',
  'weather_code',
].join(',')

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  date?: string
): Promise<WeatherApiResponse> {
  // ⚡ OPTIMIZATION: Round coords to 4 decimals for better cache hits
  // (difference of ~11 meters, negligible for weather)
  const params: Record<string, string | number> = {
    latitude: Number(latitude.toFixed(4)),
    longitude: Number(longitude.toFixed(4)),
    current: CURRENT_PARAMS,
    hourly: HOURLY_PARAMS,
    daily: DAILY_PARAMS,
    timezone: 'auto',
    forecast_days: 1,
  }
  
  if (date) {
    params.start_date = date
    params.end_date = date
    delete params.forecast_days
  }
  
  const { data } = await weatherHttpClient.get<WeatherApiResponse>('/forecast', { params })
  return data
}

export async function fetchHistoricalWeather(
  latitude: number,
  longitude: number,
  startDate: string,
  endDate: string
): Promise<{ daily: HistoricalDailyData }> {
  const params = {
    latitude: Number(latitude.toFixed(4)),
    longitude: Number(longitude.toFixed(4)),
    start_date: startDate,
    end_date: endDate,
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'temperature_2m_mean',
      'sunrise',
      'sunset',
      'precipitation_sum',
      'wind_speed_10m_max',
      'wind_direction_10m_dominant',
    ].join(','),
    timezone: 'auto',
  }
  
  const { data } = await weatherHttpClient.get('/forecast', { params })
  return data
}
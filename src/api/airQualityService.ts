import { airQualityHttpClient } from './httpClient'
import type { AirQualityApiResponse } from '../types'

const HOURLY_AQ_PARAMS = [
  'pm10',
  'pm2_5',
  'carbon_monoxide',
  'carbon_dioxide',
  'nitrogen_dioxide',
  'sulphur_dioxide',
  'european_aqi',
].join(',')

export async function fetchAirQuality(
  latitude: number,
  longitude: number,
  date?: string
): Promise<AirQualityApiResponse> {
  const today = date || new Date().toISOString().split('T')[0]
  const params = {
    latitude,
    longitude,
    hourly: HOURLY_AQ_PARAMS,
    start_date: today,
    end_date: today,
    timezone: 'auto',
  }
  const { data } = await airQualityHttpClient.get<AirQualityApiResponse>('/air-quality', { params })
  return data
}

export async function fetchHistoricalAirQuality(
  latitude: number,
  longitude: number,
  startDate: string,
  endDate: string
): Promise<AirQualityApiResponse> {
  const params = {
    latitude,
    longitude,
    hourly: 'pm10,pm2_5',
    start_date: startDate,
    end_date: endDate,
    timezone: 'auto',
  }
  const { data } = await airQualityHttpClient.get<AirQualityApiResponse>('/air-quality', { params })
  return data
}
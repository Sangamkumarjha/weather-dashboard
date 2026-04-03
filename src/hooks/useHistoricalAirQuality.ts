import { useQuery } from '@tanstack/react-query'
import { fetchHistoricalAirQuality } from '../api/airQualityService'
import type { Coordinates } from '../types'

export function useHistoricalAirQuality(
  coords: Coordinates | null,
  startDate: string,
  endDate: string
) {
  return useQuery({
    queryKey: ['historicalAQ', coords?.latitude, coords?.longitude, startDate, endDate],
    queryFn: () =>
      fetchHistoricalAirQuality(coords!.latitude, coords!.longitude, startDate, endDate),
    enabled: !!coords && !!startDate && !!endDate,
    staleTime: 30 * 60 * 1000,
  })
}
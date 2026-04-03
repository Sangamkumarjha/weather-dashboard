import { useQuery } from '@tanstack/react-query'
import { fetchAirQuality } from '../api/airQualityService'
import type { Coordinates } from '../types'

export function useAirQuality(coords: Coordinates | null, date?: string) {
  return useQuery({
    queryKey: ['airQuality', coords?.latitude, coords?.longitude, date],
    queryFn: () => fetchAirQuality(coords!.latitude, coords!.longitude, date),
    enabled: !!coords,
    staleTime: 5 * 60 * 1000,
  })
}
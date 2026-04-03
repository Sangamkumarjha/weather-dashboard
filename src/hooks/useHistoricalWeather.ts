import { useQuery } from '@tanstack/react-query'
import { fetchHistoricalWeather } from '../api/weatherService'
import type { Coordinates } from '../types'

export function useHistoricalWeather(
  coords: Coordinates | null,
  startDate: string,
  endDate: string
) {
  return useQuery({
    queryKey: ['historicalWeather', coords?.latitude, coords?.longitude, startDate, endDate],
    queryFn: () =>
      fetchHistoricalWeather(coords!.latitude, coords!.longitude, startDate, endDate),
    enabled: !!coords && !!startDate && !!endDate,
    staleTime: 30 * 60 * 1000, // historical data is stable
  })
}
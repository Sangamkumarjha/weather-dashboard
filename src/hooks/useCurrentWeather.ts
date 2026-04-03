import { useQuery } from '@tanstack/react-query'
import { fetchCurrentWeather } from '../api/weatherService'
import type { Coordinates } from '../types'

export function useCurrentWeather(coords: Coordinates | null, date?: string) {
  return useQuery({
    queryKey: [
      'currentWeather',
      coords?.latitude.toFixed(4), // Rounded for cache consistency
      coords?.longitude.toFixed(4),
      date,
    ],
    queryFn: () => fetchCurrentWeather(coords!.latitude, coords!.longitude, date),
    enabled: !!coords,
    staleTime: 10 * 60 * 1000, // ⚡ 10 minutes (weather changes slowly)
    gcTime: 30 * 60 * 1000, // Keep in cache for 30 min
    refetchOnWindowFocus: false, // ⚡ Don't refetch on tab switch
    refetchOnMount: false, // ⚡ Don't refetch if data is fresh
    retry: 1, // Only retry once
    retryDelay: 500, // Quick retry
  })
}
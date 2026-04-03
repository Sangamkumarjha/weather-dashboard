// hooks/useGeolocation.ts
import { useState, useEffect, useMemo } from 'react'

export function useGeolocation() {
  const [state, setState] = useState<{
    status: 'idle' | 'loading' | 'success' | 'error'
    message: string
  }>({ status: 'idle', message: '' })

  const [rawCoords, setRawCoords] = useState<{ latitude: number; longitude: number } | null>(null)

  // ⚡ OPTIMIZATION: Round coords to prevent cache misses
  const coords = useMemo(() => {
    if (!rawCoords) return null
    return {
      latitude: Number(rawCoords.latitude.toFixed(4)),
      longitude: Number(rawCoords.longitude.toFixed(4)),
    }
  }, [rawCoords])

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({ status: 'error', message: 'Geolocation not supported' })
      return
    }

    setState({ status: 'loading', message: '' })

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setRawCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
        setState({ status: 'success', message: '' })
      },
      (error) => {
        setState({ status: 'error', message: error.message })
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 } // ⚡ Cache for 5 min
    )
  }, [])

  return { state, coords }
}
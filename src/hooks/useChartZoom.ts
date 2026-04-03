import { useState, useCallback } from 'react'

interface ZoomState {
  startIndex?: number
  endIndex?: number
}

export function useChartZoom(dataLength: number) {
  const [zoom, setZoom] = useState<ZoomState>({})

  const handleBrushChange = useCallback((brushData: { startIndex?: number; endIndex?: number }) => {
    setZoom({
      startIndex: brushData.startIndex,
      endIndex: brushData.endIndex,
    })
  }, [])

  const resetZoom = useCallback(() => {
    setZoom({})
  }, [])

  const isZoomed =
    zoom.startIndex !== undefined &&
    zoom.endIndex !== undefined &&
    (zoom.startIndex > 0 || zoom.endIndex < dataLength - 1)

  return { zoom, handleBrushChange, resetZoom, isZoomed }
}
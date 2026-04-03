import { createContext, useState, useCallback, type ReactNode } from 'react'
import type { Unit } from '../types'

interface UnitContextType {
  unit: Unit
  toggleUnit: () => void
  convertTemp: (celsius: number) => number
  formatTemp: (celsius: number, showUnit?: boolean) => string
}

export const UnitContext = createContext<UnitContextType>({
  unit: 'celsius',
  toggleUnit: () => {},
  convertTemp: (c) => c,
  formatTemp: (c) => `${Math.round(c)}°C`,
})

const UNIT_KEY = 'nimbus-unit'

export function UnitProvider({ children }: { children: ReactNode }) {
  const [unit, setUnit] = useState<Unit>(() => {
    try {
      const stored = localStorage.getItem(UNIT_KEY) as Unit | null
      if (stored === 'celsius' || stored === 'fahrenheit') return stored
    } catch {
      // localStorage not available
    }
    return 'celsius'
  })

  const toggleUnit = useCallback(() => {
    setUnit((u) => {
      const next = u === 'celsius' ? 'fahrenheit' : 'celsius'
      try {
        localStorage.setItem(UNIT_KEY, next)
      } catch {
        // Silently fail
      }
      return next
    })
  }, [])

  const convertTemp = useCallback(
    (celsius: number): number => {
      if (unit === 'fahrenheit') {
        return (celsius * 9) / 5 + 32
      }
      return celsius
    },
    [unit]
  )

  const formatTemp = useCallback(
    (celsius: number, showUnit = true): string => {
      const value = Math.round(convertTemp(celsius))
      if (!showUnit) return `${value}°`
      return `${value}°${unit === 'celsius' ? 'C' : 'F'}`
    },
    [convertTemp, unit]
  )

  return (
    <UnitContext.Provider value={{ unit, toggleUnit, convertTemp, formatTemp }}>
      {children}
    </UnitContext.Provider>
  )
}
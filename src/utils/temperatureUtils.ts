import type { Unit } from '../types'

export const toFahrenheit = (c: number): number =>
  Math.round((c * 9) / 5 + 32)

export const convertTemp = (c: number, unit: Unit): number =>
  unit === 'celsius' ? Math.round(c * 10) / 10 : toFahrenheit(c)

export const tempLabel = (unit: Unit): string =>
  unit === 'celsius' ? '°C' : '°F'

export const convertTempArray = (arr: number[], unit: Unit): number[] =>
  arr.map((v) => convertTemp(v, unit))

/** Wind direction degrees → compass label */
export const windDirection = (deg: number): string => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return dirs[Math.round(deg / 45) % 8]
}

/** AQI color based on European AQI */
export const aqiColor = (aqi: number): string => {
  if (aqi <= 20) return '#22c55e'
  if (aqi <= 40) return '#84cc16'
  if (aqi <= 60) return '#eab308'
  if (aqi <= 80) return '#f97316'
  if (aqi <= 100) return '#ef4444'
  return '#7c3aed'
}

export const aqiLabel = (aqi: number): string => {
  if (aqi <= 20) return 'Good'
  if (aqi <= 40) return 'Fair'
  if (aqi <= 60) return 'Moderate'
  if (aqi <= 80) return 'Poor'
  if (aqi <= 100) return 'Very Poor'
  return 'Hazardous'
}
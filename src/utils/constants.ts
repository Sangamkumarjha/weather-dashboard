export const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0:  { label: 'Clear Sky',          icon: '☀️' },
  1:  { label: 'Mainly Clear',       icon: '🌤️' },
  2:  { label: 'Partly Cloudy',      icon: '⛅' },
  3:  { label: 'Overcast',           icon: '☁️' },
  45: { label: 'Foggy',              icon: '🌫️' },
  48: { label: 'Icy Fog',            icon: '🌫️' },
  51: { label: 'Light Drizzle',      icon: '🌦️' },
  53: { label: 'Drizzle',            icon: '🌦️' },
  55: { label: 'Heavy Drizzle',      icon: '🌧️' },
  61: { label: 'Light Rain',         icon: '🌧️' },
  63: { label: 'Rain',               icon: '🌧️' },
  65: { label: 'Heavy Rain',         icon: '🌧️' },
  71: { label: 'Light Snow',         icon: '🌨️' },
  73: { label: 'Snow',               icon: '❄️' },
  75: { label: 'Heavy Snow',         icon: '❄️' },
  80: { label: 'Rain Showers',       icon: '⛈️' },
  81: { label: 'Rain Showers',       icon: '⛈️' },
  82: { label: 'Heavy Showers',      icon: '⛈️' },
  95: { label: 'Thunderstorm',       icon: '⛈️' },
  99: { label: 'Hail Thunderstorm',  icon: '⛈️' },
}

export const AQI_LEVELS = [
  { max: 20,  label: 'Good',       color: '#22c55e' },
  { max: 40,  label: 'Fair',       color: '#84cc16' },
  { max: 60,  label: 'Moderate',   color: '#eab308' },
  { max: 80,  label: 'Poor',       color: '#f97316' },
  { max: 100, label: 'Very Poor',  color: '#ef4444' },
  { max: Infinity, label: 'Hazardous', color: '#7c3aed' },
]

export const CHART_COLORS = {
  temperature: '#f97316',
  humidity:    '#06b6d4',
  precipitation: '#6366f1',
  visibility:  '#8b5cf6',
  wind:        '#10b981',
  pm10:        '#f43f5e',
  pm25:        '#a855f7',
  tempMax:     '#ef4444',
  tempMin:     '#3b82f6',
  tempMean:    '#f97316',
  sunrise:     '#fbbf24',
  sunset:      '#f97316',
}

export const MAX_HISTORICAL_DAYS = 730 // 2 years
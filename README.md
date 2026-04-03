# 🌤️ Nimbus Weather Dashboard

A modern, blazing-fast weather dashboard built with React, TypeScript, and TailwindCSS. Get real-time weather data, air quality metrics, and historical trends with a beautiful dark/light theme UI.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6.svg)
![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg)

---

## 🌐 Live Demo

👉 https://weather-dashboard-sjha.vercel.app/

## ✨ Features

### 🌡️ **Real-Time Weather**
- Current temperature with "feels like" metric
- Hourly forecasts for the next 24 hours
- Daily min/max temperature tracking
- Weather condition codes (WMO standard)
- UV index, humidity, precipitation, and wind data

### 🌬️ **Air Quality Monitoring**
- European Air Quality Index (AQI)
- PM2.5 and PM10 particulate matter levels
- Carbon monoxide (CO), Carbon dioxide (CO₂)
- Nitrogen dioxide (NO₂), Sulphur dioxide (SO₂)
- Color-coded air quality status

### 📊 **Historical Data Analysis**
- Temperature trends (max/mean/min) over time
- Sunrise & sunset cycle visualization
- Precipitation patterns
- Wind speed & direction history
- Customizable date range (up to 2 years)

### 🎨 **Beautiful UI/UX**
- 🌓 Dark & Light theme with system preference detection
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Sub-50ms load times (cached requests)
- 🎯 Accessible keyboard navigation
- 🔄 Smart caching with React Query
- 📈 Interactive Recharts visualizations

### 🌍 **Location-Based**
- Auto-detects user location via Geolocation API
- Works worldwide with Open-Meteo API
- Supports manual date selection
- Timezone-aware calculations

---

## 🔗 API Integration

- Open-Meteo API → https://open-meteo.com
- Browser Geolocation API


## ⚡ Performance Optimizations

- React Query caching (staleTime, cacheTime)
- Lazy loading for charts
- Optimized API payload
- Minimal re-renders

---

## 🛠️ Error Handling

- API failure handling
- Location permission fallback
- Retry mechanism
- User-friendly error UI

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm 9+ or yarn 1.22+

### Installation

```bash
# Clone the repository
git remote add origin https://github.com/Sangamkumarjha/weather-dashboard.git
cd weather-dashboard

# Install dependencies
npm install

# Start development server
npm run dev




## 📁 Project Structure


nimbus-weather-dashboard/
├── public/
│   └── sw.js                    # Service worker (optional)
├── src/
│   ├── api/
│   │   ├── httpClient.ts        # Axios instances + interceptors
│   │   ├── weatherService.ts    # Weather API calls
│   │   └── airQualityService.ts # AQI API calls
│   ├── components/
│   │   ├── charts/              # Recharts components
│   │   │   ├── BaseChart.tsx
│   │   │   ├── HourlyTemperatureChart.tsx
│   │   │   ├── HistoricalTemperatureChart.tsx
│   │   │   └── ...
│   │   ├── common/              # Reusable UI components
│   │   │   ├── ErrorState.tsx
│   │   │   └── LoadingSkeleton.tsx
│   │   └── weather/             # Domain-specific components
│   │       ├── WeatherMetricCard.tsx
│   │       └── AirQualitySection.tsx
│   ├── context/
│   │   ├── ThemeContext.tsx     # Dark/light theme provider
│   │   └── UnitContext.tsx      # Temperature unit provider
│   ├── hooks/
│   │   ├── useGeolocation.ts    # Browser geolocation hook
│   │   ├── useCurrentWeather.ts # React Query weather hook
│   │   ├── useAirQuality.ts     # React Query AQI hook
│   │   ├── useChartZoom.ts      # Chart brush/zoom state
│   │   └── useDebounce.ts       # Debounce utility
│   ├── pages/
│   │   ├── CurrentWeatherPage.tsx
│   │   └── HistoricalPage.tsx
│   ├── utils/
│   │   ├── dateUtils.ts         # Date formatting helpers
│   │   ├── temperatureUtils.ts  # Unit conversion, AQI logic
│   │   └── constants.ts         # WMO codes, colors, limits
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx                  # Root component + routing
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles + design system
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js



Light Mode
CSS

--bg-primary: #f8fafc;      /* Warm off-white */
--bg-card: #ffffff;         /* Pure white cards */
--text-primary: #0f172a;    /* Almost black */
--text-secondary: #334155;  /* Dark slate */
--text-tertiary: #64748b;   /* Medium slate */
--accent-primary: #4f46e5;  /* Indigo */


Dark Mode
CSS

--bg-primary: #030712;      /* Deep navy */
--bg-card: #0f172a;         /* Dark slate */
--text-primary: #f8fafc;    /* Off-white */
--text-secondary: #e2e8f0;  /* Light slate */
--accent-primary: #818cf8;  /* Light indigo */
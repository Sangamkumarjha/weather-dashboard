import axios from 'axios'

// Extend axios config type to include metadata
declare module 'axios' {
  export interface AxiosRequestConfig {
    metadata?: { startTime: number }
  }
}

export const weatherHttpClient = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 8000, // Reduced from 10s to 8s for faster failures
  headers: { 
    'Accept-Encoding': 'gzip, deflate, br', // Enable compression
  },
})

export const airQualityHttpClient = axios.create({
  baseURL: 'https://air-quality-api.open-meteo.com/v1',
  timeout: 8000,
  headers: { 
    'Accept-Encoding': 'gzip, deflate, br',
  },
})

// Request interceptor — log in dev + add performance tracking
weatherHttpClient.interceptors.request.use((config) => {
  // Add start time for performance measurement
  config.metadata = { startTime: Date.now() }
  
  if (import.meta.env.DEV) {
    console.debug('[WeatherAPI] 📡', config.url, config.params)
  }
  return config
})

airQualityHttpClient.interceptors.request.use((config) => {
  config.metadata = { startTime: Date.now() }
  
  if (import.meta.env.DEV) {
    console.debug('[AirQualityAPI] 📡', config.url, config.params)
  }
  return config
})

// Response interceptor — unified error handling + performance logging
const responseInterceptor = (response: any) => {
  if (import.meta.env.DEV && response.config.metadata?.startTime) {
    const duration = Date.now() - response.config.metadata.startTime
    const emoji = duration < 500 ? '⚡' : duration < 1000 ? '✅' : '⚠️'
    console.debug(`${emoji} ${response.config.baseURL}${response.config.url}: ${duration}ms`)
  }
  return response
}

const errorInterceptor = (error: unknown) => {
  // Log performance even on errors
  if (import.meta.env.DEV && axios.isAxiosError(error) && error.config?.metadata?.startTime) {
    const duration = Date.now() - error.config.metadata.startTime
    console.error(`❌ ${error.config.baseURL}${error.config.url}: ${duration}ms - ${error.message}`)
  }

  if (axios.isAxiosError(error)) {
    const msg = error.response?.data?.reason || error.message
    return Promise.reject(new Error(msg))
  }
  return Promise.reject(error)
}

weatherHttpClient.interceptors.response.use(responseInterceptor, errorInterceptor)
airQualityHttpClient.interceptors.response.use(responseInterceptor, errorInterceptor)
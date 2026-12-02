const GEO_URL = import.meta.env.VITE_GEO_URL
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL

export async function fetchWeatherByCity(cityName) {
  const geoRes = await fetch(
    `${GEO_URL}/search?name=${encodeURIComponent(cityName)}&count=1`
  )
  if (!geoRes.ok) throw new Error('مشكلة في الاتصال بالسيرفر')

  const geoData = await geoRes.json()

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('المدينة مش موجودة')
  }

  const { name, country, latitude, longitude } = geoData.results[0]

  const weatherRes = await fetch(
    `${WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  )
  if (!weatherRes.ok) throw new Error('مشكلة في جلب الطقس')

  const weatherData = await weatherRes.json()

  return {
    name,
    country,
    latitude,
    longitude,
    temperature: weatherData.current.temperature_2m,
    humidity: weatherData.current.relative_humidity_2m,
    windSpeed: weatherData.current.wind_speed_10m,
    weatherCode: weatherData.current.weather_code,
  }
}
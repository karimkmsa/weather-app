import { useEffect, useState } from 'react'
import { fetchWeatherByCity } from './api/weather'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import FavoritesList from './components/FavoritesList'
import ThemeToggle from './components/ThemeToggle'

export default function App() {
  const [city, setCity] = useState('')     
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadWeather = async (cityName) => {
    if (!cityName.trim()) return
    setLoading(true)
    setError('')
    try {
      const data = await fetchWeatherByCity(cityName)
      setWeather(data)
    } catch (err) {
      setWeather(null)
      setError(err.message)
    } finally {
      setLoading(false) 
        }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadWeather('Cairo')
  }, [])

  const handleFavoriteSelect = (name) => {
    setCity(name)
    loadWeather(name)
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 transition-colors dark:bg-gray-900">
      <div className="mx-auto max-w-md space-y-4 p-4">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold dark:text-white">🌤️ تطبيق الطقس</h1>
          <ThemeToggle />
        </header>

        <SearchBar
          value={city}
          onChange={setCity}
          onSearch={() => loadWeather(city)}
        />

        {loading && <p className="text-center dark:text-white">⏳ Loading...</p>}

        {error && (
          <p className="rounded-lg bg-red-100 p-3 text-center text-red-700">
            ❌ {error}
          </p>
        )}

        {!loading && weather && <WeatherCard weather={weather} />}

        <FavoritesList onSelect={handleFavoriteSelect} />
      </div>
    </div>
  )
}
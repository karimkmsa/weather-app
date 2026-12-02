import { getWeatherInfo } from "../utils/weatherCodes";
import { useFavorites } from "../store/useFavorites";

export default function WeatherCard({ weather }) {
  const { emoji, label } = getWeatherInfo(weather.weatherCode);
  const favorites = useFavorites((s) => s.favorites);
  const addFavorite = useFavorites((s) => s.addFavorite);

  const isFavorite = favorites.some(
    (c) => c.latitude === weather.latitude && c.longitude === weather.longitude,
  );

  return (
    <div
      className="rounded-2xl bg-white p-6 text-center shadow-lg
                    dark:bg-gray-800 dark:text-white"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {weather.name}، {weather.country}
        </h2>
        <button
          onClick={() =>
            addFavorite({
              name: weather.name,
              country: weather.country,
              latitude: weather.latitude,
              longitude: weather.longitude,
            })
          }
          disabled={isFavorite}
          title="أضف للمفضلة"
          className="text-2xl disabled:opacity-40"
        >
          ⭐
        </button>
      </div>

      <div className="my-4 text-7xl">{emoji}</div>
      <p className="text-gray-500 dark:text-gray-400">{label}</p>
      <p className="my-2 text-5xl font-bold">{weather.temperature}°C</p>

      <div className="mt-4 flex justify-around text-sm">
        <p>💧 الرطوبة: {weather.humidity}%</p>
        <p>💨 الرياح: {weather.windSpeed} km/h</p>
      </div>
    </div>
  );
}

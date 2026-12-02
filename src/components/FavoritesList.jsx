import { useFavorites } from '../store/useFavorites'

export default function FavoritesList({ onSelect }) {
  const favorites = useFavorites((s) => s.favorites)
  const removeFavorite = useFavorites((s) => s.removeFavorite)

  return (
    <div className="rounded-2xl bg-white p-4 shadow dark:bg-gray-800 dark:text-white">
      <h3 className="mb-3 font-bold">⭐ المفضلة</h3>

      {favorites.length === 0 ? (
        <p className="text-sm text-gray-500">لسه مفيش مدن مفضلة</p>
      ) : (
        <ul className="space-y-2">
          {favorites.map((city) => (
            <li
              key={`${city.latitude}-${city.longitude}`}
              className="flex items-center justify-between rounded-lg
                         bg-gray-100 px-3 py-2 dark:bg-gray-700"
            >
              <button
                onClick={() => onSelect(city.name)}
                className="flex-1 text-start hover:underline"
              >
                {city.name}، {city.country}
              </button>
              <button
                onClick={() => removeFavorite(city.name)}
                className="text-red-500 hover:text-red-700"
                title="احذف"
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
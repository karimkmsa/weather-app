import { create } from 'zustand'

export const useFavorites = create((set, get) => ({
  favorites: [],

  addFavorite: (city) => {
    const exists = get().favorites.some(
      (c) => c.latitude === city.latitude && c.longitude === city.longitude
    )
    if (exists) return 
    set((state) => ({ favorites: [...state.favorites, city] }))
  },

  removeFavorite: (name) =>
    set((state) => ({
      favorites: state.favorites.filter((c) => c.name !== name),
    })),
}))
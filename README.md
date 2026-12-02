# 🌤️ Weather App
 
A simple weather app built with React. Search for any city to see its current weather, and save your favorite cities for quick access.
 
**Live Demo:** [WeatherApp]([https://your-app.vercel.app](https://weather-app-rouge-two-65.vercel.app/))
 
## Features
 
- 🔍 Search for any city by name
- 🏙️ Shows Cairo's weather automatically when the page opens
- 🌡️ Displays temperature (°C), humidity, wind speed, and a weather emoji
- ⏳ Loading state while fetching data
- ❌ Error message when a city is not found
- ⭐ Add cities to favorites, click one to see its weather, or remove it
- 🌙 Dark / Light mode toggle
## Tech Stack
 
| Tool | Purpose |
|---|---|
| [Vite](https://vitejs.dev/) + [React](https://react.dev/) | Project setup and UI |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Zustand](https://zustand-demo.pmnd.rs/) | Favorites state management |
| Context API | Dark / Light theme |
| [Open-Meteo API](https://open-meteo.com/) | Geocoding and weather data (free, no API key) |
 
## How It Works
 
The app makes two sequential API calls:
 
```
City name → Geocoding API → (latitude, longitude) → Weather API → Weather card
```
 
1. The city name is sent to the Geocoding API to get its coordinates.
2. The coordinates are then used to fetch the current weather.
The `weather_code` returned by the API follows the WMO standard and is mapped to an emoji and a label.
 
| Code | Weather |
|---|---|
| 0 | ☀️ Clear |
| 1–3 | ⛅ Partly cloudy |
| 45, 48 | 🌫️ Fog |
| 51–67 | 🌧️ Rain |
| 71–77 | ❄️ Snow |
| 80–82 | 🌦️ Rain showers |
| 95–99 | ⛈️ Thunderstorm |
 
## Getting Started
 
### 1. Clone the repository
 
```bash
git clone https://github.com/karimkmsa/weather-app.git
cd weather-app
```
 
### 2. Install dependencies
 
```bash
npm install
```
 
### 3. Set up environment variables
 
Copy the example file:
 
```bash
cp .env.example .env
```
 
The `.env` file should contain:
 
```
VITE_GEO_URL=https://geocoding-api.open-meteo.com/v1
VITE_WEATHER_URL=https://api.open-meteo.com/v1
```
 
### 4. Run the app
 
```bash
npm run dev
```
 
Then open the local URL shown in the terminal (usually `http://localhost:5173`).
 
## Project Structure
 
```
src/
├── api/            # API calls (fetchWeatherByCity)
├── components/     # SearchBar, WeatherCard, FavoritesList, ThemeToggle
├── context/        # ThemeContext (Context API)
├── store/          # useFavorites (Zustand)
├── utils/          # weatherCodes (code → emoji)
├── App.jsx
├── main.jsx
└── index.css
```
 
## Deployment
 
Deployed on Vercel. When deploying, add these environment variables in the platform settings:
 
- `VITE_GEO_URL`
- `VITE_WEATHER_URL`
> Vite embeds env variables at build time, so redeploy after changing them.
 
## Author
 
**Karim** — [@karimkmsa](https://github.com/karimkmsa)

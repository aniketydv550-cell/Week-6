# SkyCast — Multi-Page Weather App

A responsive React weather application with client-side routing, live weather data, and a saved temperature-unit preference.

## Technology stack
- React 18 and Vite
- React Router DOM for `/`, `/about`, and `/contact`
- Axios for asynchronous HTTP requests
- Open-Meteo Geocoding and Forecast REST APIs
- Browser Local Storage for the Celsius/Fahrenheit preference

## API choice
SkyCast uses [Open-Meteo](https://open-meteo.com/), which provides weather forecasts and geocoding without requiring an API key for this educational project. The app first resolves a city to coordinates using the geocoding endpoint, then requests current temperature, relative humidity, and weather code from the forecast endpoint.

## Local setup
Requires Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build with:

```bash
npm run build
npm run preview
```

## Environment variables
No API key or environment variable is required. Open-Meteo is called directly from the browser. If you later switch to a provider requiring a secret key, place it in a local `.env` file (for Vite, variables exposed to browser code must use the `VITE_` prefix) and never commit secrets to GitHub.

## Features
- Default city (Kathmandu) loads on initial mount.
- Five selectable cities: Kathmandu, London, New York, Tokyo, and Sydney.
- Current temperature, relative humidity, and weather conditions.
- Celsius/Fahrenheit preference persisted in Local Storage.
- Responsive navigation and accessible contact form.
- Loading, empty, and error states.

## Project structure

```text
src/
  components/   Navbar, WeatherCard
  hooks/        useTemperatureUnit
  pages/        Home, About, Contact
  services/     weatherApi
  styles/       global.css
  App.jsx
  main.jsx
```


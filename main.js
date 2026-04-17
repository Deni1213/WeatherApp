// config.js se carga en index.html ANTES de main.js
// por eso API_CONFIG está disponible aquí

const weatherCache = new Map();

const button = document.getElementById("searchBtn");

button.addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (!city.trim()) {
    result.textContent = "⚠️ Escribe una ciudad";
    return;
  }

  result.textContent = "Cargando...";

  const data = await getCurrentWeatherByCity(city);

  if (data) {
    result.textContent = `🌡️ ${data.city}, ${data.country}: ${data.temperature}°C`;
  } else {
    result.textContent = "❌ No se pudo obtener el clima";
  }
});

// Obtiene clima: revisa caché, pide coordenadas a API, luego clima, y guarda en caché
async function getCurrentWeatherByCity(city) {
  const normalizedCity = city.trim().toLowerCase();
  const now = Date.now();

  try {
    // Si está en caché y no ha expirado, devolver datos guardados
    if (weatherCache.has(normalizedCity)) {
      const cached = weatherCache.get(normalizedCity);
      if (now - cached.timestamp < API_CONFIG.CACHE_DURATION) {
        console.log("📦 Usando caché");
        return cached.data;
      }
    }

    // Timeout de 5 segundos para las solicitudes
    const abortController = new AbortController();
    const timeoutId = setTimeout(() => abortController.abort(), API_CONFIG.API_TIMEOUT);

    let name, country, weatherData;

    try {
      // Obtener coordenadas (latitud, longitud) de la ciudad
      const geoResponse = await fetch(
        `${API_CONFIG.GEO_API_URL}?name=${normalizedCity}&count=1`,
        { signal: abortController.signal }
      );

      if (!geoResponse.ok) {
        throw new Error(`Error HTTP: ${geoResponse.status}`);
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Ciudad no encontrada");
      }

      const geoResult = geoData.results[0];
      const latitude = geoResult.latitude;
      const longitude = geoResult.longitude;
      name = geoResult.name;
      country = geoResult.country;

      // Obtener clima actual usando las coordenadas
      const weatherResponse = await fetch(
        `${API_CONFIG.WEATHER_API_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
        { signal: abortController.signal }
      );

      if (!weatherResponse.ok) {
        throw new Error(`Error HTTP: ${weatherResponse.status}`);
      }

      weatherData = await weatherResponse.json();

      const result = {
        city: name,
        country: country,
        temperature: weatherData.current_weather.temperature
      };

      // Guardar en caché para las próximas búsquedas
      weatherCache.set(normalizedCity, {
        data: result,
        timestamp: now
      });

      console.log("🌐 Datos desde API");

      return result;
    } catch (error) {
      // Si la solicitud tardó más de 5 segundos, es un timeout
      if (error.name === "AbortError") {
        throw new Error(`⏱️ Timeout: La API tardó más de ${API_CONFIG.API_TIMEOUT / 1000}s`);
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }

  } catch (error) {
    console.error("❌ Error:", error.message);
    return null;
  }
}

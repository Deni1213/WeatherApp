// =====================================
// 🧪 ARCHIVO DE PRUEBAS - test.js
// =====================================
// Este archivo contiene 3 casos de prueba:
// ✅ Caso 1: Solicitud exitosa
// ❌ Caso 2: Solicitud fallida (ciudad inválida)
// ⏱️ Caso 3: Timeout (API no responde)
//
// CÓMO USAR:
// En la consola del navegador, escribe: runTests()
// =====================================

async function runTests() {
  console.log("🔍 INICIANDO PRUEBAS...\n");
  console.log("=========================================");

  // ===================================
  // ✅ CASO 1: SOLICITUD EXITOSA
  // ===================================
  console.log("\n📍 CASO 1: Solicitud exitosa (ciudad válida)");
  console.log("-----------------------------------------");
  
  const success = await getCurrentWeatherByCity("Puebla");

  if (success !== null && typeof success.temperature === "number") {
    console.log("✅ RESULTADO: Funciona correctamente");
    console.log(`   Datos: ${success.city}, ${success.country}. Temperatura: ${success.temperature}°C\n`);
  } else {
    console.log("❌ RESULTADO: Algo falló\n");
  }

  // ===================================
  // ❌ CASO 2: SOLICITUD FALLIDA
  // ===================================
  console.log("📍 CASO 2: Solicitud fallida (ciudad inválida)");
  console.log("-----------------------------------------");

  const invalid = await getCurrentWeatherByCity("CiudadFake123XYZ");

  if (invalid === null) {
    console.log("✅ RESULTADO: Error manejado correctamente (ciudad no encontrada)\n");
  } else {
    console.log("❌ RESULTADO: Debería haber devuelto null\n");
  }

  // ===================================
  // ⏱️ CASO 3: TIMEOUT
  // ===================================
  console.log("📍 CASO 3: Timeout (API no responde)");
  console.log("-----------------------------------------");

  // Guardamos el fetch original
  const originalFetch = window.fetch;

  // Reemplazamos fetch con uno que simula un timeout
  window.fetch = async (url, options) => {
    if (options?.signal) {
      return new Promise(() => {
        // Nunca resuelve → fuerza timeout después de 5 segundos
      });
    }
    return originalFetch(url, options);
  };

  const timeoutError = await getCurrentWeatherByCity("Barcelona");

  // Restauramos fetch original
  window.fetch = originalFetch;

  if (timeoutError === null) {
    console.log("✅ RESULTADO: Timeout manejado correctamente (API lenta)\n");
  } else {
    console.log("❌ RESULTADO: Debería haber devuelto null\n");
  }

  // ===================================
  // 🏁 FIN DE PRUEBAS
  // ===================================
  console.log("=========================================");
  console.log("🏁 PRUEBAS COMPLETADAS\n");
}

// =====================================
// ▶️ OPCIONAL: EJECUTAR AUTOMATICAMENTE
// =====================================
// Descomenta la línea de abajo si quieres que
// las pruebas se ejecuten automáticamente al cargar
// runTests();

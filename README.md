# 🌦️ APP DEL CLIMA

Una aplicación web simple para aprender **JavaScript**, que obtiene el clima actual de ciudades de todo el mundo usando la API gratuita de **Open Meteo**.

**Ideal para:** Principiantes en JavaScript que quieren aprender sobre solicitudes HTTP, caché, manejo de errores y pruebas automatizadas.

---

## 📋 TABLA DE CONTENIDOS

1. [Resumen](#-resumen-del-proyecto)
2. [Instalación](#-instalación)
3. [Cómo Usar](#-cómo-usar)
4. [Funcionalidades](#-funcionalidades)
5. [Manejo de Errores](#-manejo-de-errores)
6. [Información de la API](#-información-de-la-api)
7. [Pruebas](#-pruebas)
8. [Mejoras Futuras](#-mejoras-futuras)

---

## 🎯 RESUMEN DEL PROYECTO

Esta aplicación obtiene el clima actual de cualquier ciudad ingresada por el usuario. Lo interesante es cómo funciona internamente:

- **Consulta la API de Open Meteo** para obtener coordenadas y clima
- **Guarda los datos en caché** para no hacer solicitudes innecesarias
- **Implementa timeout** si la API tarda más de 5 segundos
- **Maneja errores** de forma elegante (ciudad no encontrada, API caída, etc)
- **Incluye 3 casos de prueba** automatizados para validar el funcionamiento

---

## ⚙️ INSTALACIÓN

### Requisitos
- Un navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de texto (VS Code, Sublime Text, etc)

### Pasos

1. **Descarga los archivos:**
   ```bash
   git clone <tu-repositorio>
   cd weather-app
   ```

2. **Estructura de archivos:**
   ```
   weather-app/
   ├── index.html      ← Abre este archivo en el navegador
   ├── config.js       ← Configuración
   ├── main.js         ← Lógica principal
   ├── test.js         ← Pruebas
   ├── style.css       ← Estilos
   ├── README.md       ← Este archivo
   └── MEJORAS.md      ← Cambios realizados
   ```

3. **Ejecutar:**
   - Abre `index.html` con doble clic o arrastra a tu navegador
   - ¡Listo! La app funciona sin instalar nada

---

## 🚀 CÓMO USAR

### Búsqueda Básica

1. Abre `index.html` en tu navegador
2. Escribe el nombre de una ciudad (ej: "Madrid", "Tokyo", "Buenos Aires")
3. Presiona el botón **Buscar**
4. Espera a que se muestre la temperatura

### Ejemplos de Ciudades para Probar

- Madrid, España
- Mexico City, Mexico
- Tokyo, Japan
- Sydney, Australia
- New York, USA

### Ver el Caché en Acción

1. Busca "Puebla"
2. Abre la consola (F12) y verás: `🌐 Datos desde API`
3. Busca "Puebla" de nuevo
4. Verás: `📦 Usando caché` (¡mucho más rápido!)

---

## 💡 FUNCIONALIDADES

### ✅ Búsqueda de Clima
- Busca el clima por nombre de ciudad
- Muestra temperatura actual en °C
- Muestra nombre de ciudad y país

### ✅ Sistema de Caché
- Guarda datos por 1 hora
- Evita solicitudes repetidas a la API
- Mejora significativamente la velocidad

### ✅ Timeout Inteligente
- Máximo 5 segundos de espera por solicitud
- Si la API es lenta, cancela automáticamente
- Evita que la app se "cuelgue"

### ✅ Manejo Robusto de Errores
- Ciudad no encontrada
- Error de conexión
- Timeout de la API
- Respuestas HTTP inválidas

### ✅ Interfaz Simple
- Diseño limpio y responsivo
- Mensajes claros de estado
- Indicadores visuales (emojis)

### ✅ Pruebas Automatizadas
- 3 casos de prueba incluidos
- Ejecutables desde la consola
- Validar funcionamiento completo

---

## 🐛 MANEJO DE ERRORES

La aplicación detecta y maneja los siguientes errores:

### Error: "❌ No se pudo obtener el clima"

**Causas posibles:**
- Internet desconectado
- Nombre de ciudad incorrecto
- API de Open Meteo no disponible
- Navegador bloqueando solicitudes CORS

**Soluciones:**
1. Verifica tu conexión a internet
2. Intenta con otra ciudad conocida
3. Abre la consola (F12) para ver el error exacto
4. Si persiste, reinicia el navegador

### Error: Ciudad no encontrada

**Causa:** El nombre de la ciudad no existe o está mal escrito

**Ejemplo:**
- ❌ "Ciudd Fakee" → No encontrada
- ✅ "Ciudad de México" → Funciona

### Error: Timeout (⏱️ API tardó más de 5s)

**Causa:** La API de Open Meteo está muy lenta

**Solución:** Espera unos segundos e intenta de nuevo

### Cómo Ver Errores en Detalle

1. Abre la consola: **F12** (o Ctrl+Shift+I)
2. Ve a la pestaña **Console**
3. Los errores aparecerán en rojo
4. Lee el mensaje para entender qué pasó

---

## 🌍 INFORMACIÓN DE LA API

### Open Meteo

**¿Qué es?** Una API meteorológica gratuita y de código abierto.

**¿Por qué la usamos?**
- ✅ Completamente gratis
- ✅ Sin límites restrictivos (10,000 req/día)
- ✅ Sin clave de API requerida
- ✅ Muy confiable y rápida

**Endpoints usados:**

#### 1. Geocoding API
Convierte nombre de ciudad → coordenadas
```
GET https://geocoding-api.open-meteo.com/v1/search?name=Madrid&count=1

Respuesta:
{
  "results": [{
    "id": 3117735,
    "name": "Madrid",
    "latitude": 40.4168,
    "longitude": -3.7038,
    "country": "Spain"
  }]
}
```

#### 2. Weather API
Obtiene clima actual por coordenadas
```
GET https://api.open-meteo.com/v1/forecast?latitude=40.4168&longitude=-3.7038&current_weather=true

Respuesta:
{
  "current_weather": {
    "temperature": 22.5,
    "windspeed": 12.3,
    "time": "2024-04-16T14:30"
  }
}
```

**Documentación oficial:** https://open-meteo.com/

---

## 🧪 PRUEBAS

### Ejecutar Pruebas desde la Consola

1. Abre `index.html` en el navegador
2. Presiona **F12** (abrir consola)
3. Escribe: `runTests()`
4. Presiona **Enter**

### Los 3 Casos de Prueba

**✅ CASO 1: Solicitud Exitosa**
- Busca una ciudad válida ("Puebla")
- Verifica que devuelve datos correctos
- Comprueba que tiene temperatura numérica

**❌ CASO 2: Solicitud Fallida**
- Busca una ciudad inexistente ("CiudadFake123XYZ")
- Verifica que devuelve `null`
- Comprueba que el error se maneja correctamente

**⏱️ CASO 3: Timeout**
- Simula una API muy lenta
- Verifica que se cancela después de 5 segundos
- Comprueba que devuelve `null`

### Ejemplo de Salida

```
🔍 INICIANDO PRUEBAS...

=========================================
📍 CASO 1: Solicitud exitosa (ciudad válida)
-----------------------------------------
✅ RESULTADO: Funciona correctamente
   Datos: Puebla, Mexico. Temperatura: 24.3°C

📍 CASO 2: Solicitud fallida (ciudad inválida)
-----------------------------------------
✅ RESULTADO: Error manejado correctamente (ciudad no encontrada)

📍 CASO 3: Timeout (API no responde)
-----------------------------------------
✅ RESULTADO: Timeout manejado correctamente (API lenta)

=========================================
🏁 PRUEBAS COMPLETADAS
```

---

## 🎓 CONCEPTOS JAVASCRIPT APRENDIDOS

### 1. Fetch API
```javascript
const response = await fetch(url);
const data = await response.json();
```
Hacer solicitudes HTTP desde JavaScript.

### 2. Async/Await
```javascript
async function obtenerClima(ciudad) {
  const data = await fetch(url);
  return data;
}
```
Código asincrónico más legible.

### 3. Map (estructura de datos)
```javascript
const cache = new Map();
cache.set("Madrid", datos);
cache.get("Madrid");
```
Almacenar pares clave-valor eficientemente.

### 4. AbortController (timeout)
```javascript
const controller = new AbortController();
setTimeout(() => controller.abort(), 5000);
fetch(url, { signal: controller.signal });
```
Cancelar solicitudes si tardan demasiado.

### 5. Try/Catch (manejo de errores)
```javascript
try {
  const data = await fetch(url);
} catch (error) {
  console.error("Error:", error);
}
```
Capturar y manejar errores elegantemente.

---

## 🔮 MEJORAS FUTURAS

### 🎯 Próximas Características Planeadas

**Fase 1: Múltiples Ciudades**
- [ ] Ver clima de varias ciudades simultáneamente
- [ ] Guardar ciudades favoritas
- [ ] Comparar clima entre ciudades

**Fase 2: Datos Adicionales**
- [ ] Mostrar humedad relativa
- [ ] Mostrar velocidad del viento
- [ ] Mostrar índice UV
- [ ] Mostrar visibilidad

**Fase 3: Pronóstico Extendido**
- [ ] Pronóstico de 5 días
- [ ] Gráficos de temperatura
- [ ] Alertas meteorológicas
- [ ] Horario de salida/puesta de sol

**Fase 4: Mejoras de UX**
- [ ] Búsqueda con autocompletar
- [ ] Geolocalización automática
- [ ] Temas (claro/oscuro)
- [ ] Cambiar unidades (°C/°F)

**Fase 5: Persistencia**
- [ ] Guardar historial de búsquedas
- [ ] Local Storage para favoritos
- [ ] Exportar datos a CSV

---

## 📊 ESTRUCTURA DEL CÓDIGO

```javascript
// config.js - Configuración centralizada
API_CONFIG = {
  GEO_API_URL,       // URL geocodificación
  WEATHER_API_URL,   // URL clima
  API_TIMEOUT,       // 5 segundos
  CACHE_DURATION     // 1 hora
}

// main.js - Lógica principal
getCurrentWeatherByCity(city)
├─ 1. Revisar caché
├─ 2. Obtener coordenadas
├─ 3. Obtener clima
├─ 4. Guardar caché
└─ 5. Retornar datos

// test.js - Pruebas
runTests()
├─ Caso 1: Exitoso
├─ Caso 2: Fallido
└─ Caso 3: Timeout
```

---

## 💻 EJERCICIOS PARA PRACTICAR

**Fácil:**
1. Cambiar timeout a 10 segundos
2. Cambiar duración del caché a 30 minutos
3. Agregar más ciudades de prueba

**Medio:**
4. Mostrar también el país y coordenadas
5. Agregar un botón para limpiar el caché
6. Mostrar hora de última actualización

**Avanzado:**
7. Implementar búsqueda con autocompletar
8. Agregar pronóstico de 3 días
9. Guardar ciudades favoritas en localStorage
10. Agregar gráfico de temperatura

---

## 📚 RECURSOS Y REFERENCIAS

### Documentación
- [MDN - Fetch API](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)
- [MDN - Async/Await](https://developer.mozilla.org/es/docs/Learn/JavaScript/Asynchronous/Promises)
- [MDN - AbortController](https://developer.mozilla.org/es/docs/Web/API/AbortController)
- [Open Meteo Docs](https://open-meteo.com/)

### Conceptos Relacionados
- APIs REST
- Promesas en JavaScript
- Gestión del estado
- Testing en JavaScript

---

## 📝 NOTAS DEL DESARROLLO

- **Fecha de creación:** Abril 2026
- **Versión:** 1.0
- **Navegadores soportados:** Chrome, Firefox, Safari, Edge
- **Dependencias:** Ninguna (vanilla JavaScript)

---

## 📞 SOPORTE Y PROBLEMAS

### Si algo no funciona:

1. **Abre la consola:** F12
2. **Busca mensajes de error** (en rojo)
3. **Revisa el archivo** `MEJORAS.md` para entender los cambios
4. **Intenta de nuevo** o reinicia el navegador

### Preguntas Frecuentes

**P: ¿Es seguro? ¿Roban mis datos?**
A: Completamente seguro. Todo funciona localmente en tu navegador. No se envía información personal.

**P: ¿Por qué es gratis?**
A: Open Meteo es de código abierto y no tiene ánimo de lucro. Puedes revisar su código en GitHub.

**P: ¿Funciona sin internet?**
A: No, necesitas internet para consultar la API. Pero el caché te permite usar datos anteriores offline.

---

## ✨ CRÉDITOS

- **API:** [Open Meteo](https://open-meteo.com/) - Datos meteorológicos gratuitos
- **Inspiración:** Proyecto educativo para aprender JavaScript
- **Licencia:** MIT (libre para usar y modificar)

---

¡Gracias por usar la App del Clima! 🌦️ ¡Buena suerte aprendiendo JavaScript! 🚀


# Chinchón

Marcador de puntos para partidas de Chinchón con baraja española. Permite anotar rondas, configurar el límite de puntos y los reenganches y consultar la clasificación.

Cada partida se guarda automáticamente desde la primera ronda. Puedes darle un nombre al configurarla. «Continuar partida» abre la última partida en curso. En «Partidas guardadas» puedes retomar otra, consultar resultados e historiales o eliminar una partida. Las partidas se guardan en la app o en el navegador que uses, sin sincronización entre dispositivos.

![Chinchón con el comodín y la escalera de siete oros](assets/android/feature-graphic-1024x500.png)

## Desarrollo

Con la versión de Node indicada en `.nvmrc`, instala las dependencias con `npm ci`. Ejecuta `npm run web`, `npm run android` o `npm run ios`. Para comprobar los tipos usa `npm run typecheck`.

Ejecuta `node --test tests/saved-games.test.mjs` para comprobar el guardado y la recuperación con AsyncStorage en memoria.

## Identidad visual

Ejecuta `npm run gen:icons` para regenerar la ilustración, los iconos y las imágenes de tienda. Consulta [las fuentes y los formatos](docs/icons.md).

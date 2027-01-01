# Desarrollo y publicación

## Entorno

Usa Node 26 (mínimo 26.13 para `@semantic-release/core`). Los flujos de GitHub Actions leen la versión de `.nvmrc`.

```bash
npm ci
npm run typecheck
npm run web
```

El proyecto usa Expo SDK 58 con React Native 0.88.2 y React 19.3.0. Mantén las versiones de React, React DOM, React Native, Babel y TypeScript alineadas con el SDK. Comprueba los cambios con `npx expo install --check` y `npx expo-doctor@latest`.

### Dependencias indirectas

Los `overrides` de `package.json` se limitan a dos paquetes. `react-native-svg` usa `css-select` 7 para incorporar las correcciones de `domutils` y `css-what`. `@expo/fingerprint` usa `minimatch` 11 para corregir el tratamiento de patrones de archivos.

Al actualizar Expo o `react-native-svg`, comprueba si ya admiten las versiones corregidas sin estas excepciones. Verifica los estilos SVG y ejecuta `npx fingerprint fingerprint:generate`, `npm audit --omit=dev` y `npm audit`. La última comprobación incluye las herramientas de publicación.

## Aplicaciones nativas

La web y las compilaciones nativas usan AsyncStorage 3 con la clave existente `chinchon-game`. Expo Go para SDK 58 incorpora la versión 2.2.0. Por eso `expo.install.exclude` exceptúa esa recomendación concreta y los comandos de móvil compilan la app localmente. Revisa la excepción al actualizar el SDK.

```bash
npm run android     # Requiere el SDK de Android y Java
npm run ios         # Requiere macOS y Xcode
npm start           # Inicia Metro para una app de desarrollo ya instalada
```

Expo genera los directorios nativos locales. Vuelve a compilar después de cambiar una dependencia nativa o la configuración de un plugin.

## Artefactos y publicación

Para regenerar los iconos ejecuta `npm run gen:icons`. Para exportar la web a `dist/` ejecuta `npx expo export --platform web`. El manifiesto y sus iconos se sirven desde `public/`.

Para generar el APK desde una copia limpia del proyecto con las dependencias instaladas, ejecuta los mismos pasos que en CI.

```bash
CI=1 npx expo prebuild --platform android --no-install
cd android
./gradlew assembleRelease
```

El APK se genera en `android/app/build/outputs/apk/release/app-release.apk`. La plantilla nativa actual usa una firma de depuración también para `release`. Para distribuir actualizaciones en una tienda hace falta configurar una firma de producción estable.

Al subir cambios a `main`, GitHub Actions prepara la web y el APK. El despliegue en GitHub Pages depende de la compilación web. Cuando ambas compilaciones terminan correctamente, `npm run release` usa `@semantic-release/core` y los plugins de `.releaserc.json` para analizar los commits y, si corresponde, generar el registro de cambios y publicar los artefactos en GitHub.

El proyecto es privado. Para actualizar `package.json` y `package-lock.json` después de la compilación, `scripts/prepare-version.mjs` ejecuta `npm version` con el npm del entorno. Esto evita instalar otra copia de npm con `@semantic-release/npm`. La versión nativa de `app.json` se actualiza manualmente antes de compilar.

Fuera de un evento `push` de GitHub Actions, el comando solo simula la publicación u omite la ejecución en solicitudes de cambios. Para simularla también en CI, usa `npm run release -- --dry-run`. La simulación comprueba los permisos del repositorio y requiere credenciales de GitHub.

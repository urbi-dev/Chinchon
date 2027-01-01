# Desarrollo y publicación

## Entorno

Usa Node 26 (mínimo 26.13 para `semantic-release`). Los flujos de GitHub Actions leen la versión de `.nvmrc`.

```bash
npm ci
npm run typecheck
npm run web
```

El proyecto usa Expo SDK 58 con React Native 0.88.2 y React 19.3.0. Mantén las versiones de React, React DOM, React Native, Babel y TypeScript alineadas con el SDK. Comprueba los cambios con `npx expo install --check` y `npx expo-doctor@latest`.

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

Al subir cambios a `main`, GitHub Actions prepara la web y el APK. El despliegue en GitHub Pages depende de la compilación web. Cuando ambas compilaciones terminan correctamente, `semantic-release` analiza los commits y, si corresponde, genera el registro de cambios y publica los artefactos en GitHub.

El plugin de npm actualiza la versión del proyecto en `package.json` y `package-lock.json` después de la compilación. La versión nativa de `app.json` se actualiza manualmente antes de compilar.

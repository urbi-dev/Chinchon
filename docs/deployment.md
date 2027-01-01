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

La web y las compilaciones nativas usan AsyncStorage 3 y conservan la partida anterior de la clave `chinchon-game`. Las partidas nuevas se guardan por separado. Expo Go para SDK 58 incorpora la versión 2.2.0. Por eso `expo.install.exclude` exceptúa esa recomendación concreta y los comandos de móvil compilan la app localmente. Revisa la excepción al actualizar el SDK.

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

El APK de Gradle se genera en `android/app/build/outputs/apk/release/app-release.apk`. Es un archivo intermedio con la firma de depuración de Expo. Para distribuir la aplicación usa el APK firmado de GitHub Releases.

### Versión automática

En cada push a `main`, el job `plan` ejecuta `npm run release -- --dry-run` para calcular la próxima versión con `@semantic-release/core` y `.releaserc.json`. Si los commits no requieren una release, se compila la versión actual. La simulación comprueba los permisos del repositorio y requiere credenciales de GitHub.

Antes de exportar la web y de generar Android, cada job ejecuta `scripts/prepare-version.mjs` sobre el mismo commit. El script sincroniza `package.json`, `package-lock.json` y `expo.version` mediante el npm del entorno y la configuración de Expo. Incrementa `expo.android.versionCode` una sola vez por versión nueva. No edites estos campos manualmente.

GitHub Pages se despliega al terminar la web. Una vez listos ambos artefactos, el job `release` comprueba que la versión calculada sigue coincidiendo, guarda los cambios de versión y el registro de cambios, crea la etiqueta y publica el APK y el ZIP.

### Firma de Android

El entorno de GitHub Actions `android-production` admite solo la rama `main`. El paso de firma recibe `ANDROID_KEYSTORE_BASE64` (almacén PKCS12 codificado en base64, alias `chinchon`) y `ANDROID_KEYSTORE_PASSWORD` (contraseña del almacén y de la clave). Mantén una copia de seguridad cifrada fuera del repositorio y guarda la contraseña por separado.

`scripts/sign-android.sh` usa `apksigner` para sustituir la firma de depuración en una copia del APK. Antes de subirla comprueba la firma y la huella SHA-256 del certificado de producción, el identificador de la app, la versión y el código de Android. Si falla alguna comprobación, el job se detiene. El almacén temporal se elimina al salir.

Las versiones hasta la 1.2.0 usan una firma de depuración. Para pasar a la firma de producción hay que desinstalar la versión anterior, lo que borra las partidas locales. Conserva la misma clave de producción para las actualizaciones posteriores.

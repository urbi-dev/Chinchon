#!/usr/bin/env bash
set -euo pipefail
umask 077

: "${ANDROID_KEYSTORE_BASE64:?Falta el almacén de firma}"
: "${ANDROID_KEYSTORE_PASSWORD:?Falta la contraseña de firma}"
: "${BUILD_VERSION:?Falta la versión de la compilación}"
tools=$(ls -d "${ANDROID_HOME:?}"/build-tools/*/ | sort -V | tail -1)
input=android/app/build/outputs/apk/release/app-release.apk
output="${RUNNER_TEMP:?}/app-release.apk"
keystore=$(mktemp "$RUNNER_TEMP/chinchon.XXXXXXXX")
trap 'rm -f -- "$keystore"' EXIT

# La clave solo se usa tras compilar. apksigner sustituye la firma de Expo.
printf '%s' "$ANDROID_KEYSTORE_BASE64" | base64 --decode > "$keystore"
unset ANDROID_KEYSTORE_BASE64
"${tools}apksigner" sign --ks "$keystore" --ks-type PKCS12 \
  --ks-key-alias chinchon --ks-pass env:ANDROID_KEYSTORE_PASSWORD \
  --out "$output" "$input"
unset ANDROID_KEYSTORE_PASSWORD

# Huella pública del certificado de producción de Chinchón.
fingerprint=d73612870e55d2576503a8805928a02d56fdab9d0cdcb0f22d54edaa712c0d7d
certs=$("${tools}apksigner" verify --print-certs "$output")
actual=$(awk '/^Signer #[0-9]+ certificate SHA-256 digest:/ {print $NF}' <<< "$certs")
if [[ "$actual" != "$fingerprint" ]]; then
  echo "El certificado del APK no coincide con el de producción." >&2
  exit 1
fi

code=$(jq -er '.expo.android.versionCode' app.json)
package=$(jq -er '.expo.android.package' app.json)
badging=$("${tools}aapt" dump badging "$output")
grep -F "package: name='$package' versionCode='$code' versionName='$BUILD_VERSION'" <<< "$badging"
echo "APK verificado con certificado SHA-256 $actual"

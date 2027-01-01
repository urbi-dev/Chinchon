# Identidad visual de Chinchón

El comodín guiña un ojo y sostiene un cetro rematado con un bufón en miniatura. Lleva un gorro de dos puntas azul y amarillo con cascabeles dorados y un traje rojo y verde. En el icono asoma delante de una moneda y detrás de una escalera del 1 al 7 de oros. El fondo es verde tapete. Para que la mano se distinga en pequeño, el icono agranda los números y simplifica los oros. La portada y la victoria por chinchón conservan la baraja detallada.

## Colores y tipografía

La interfaz toma los colores y las familias de `src/theme.ts`. El fondo blanco cálido (`#FDFCF7`) recuerda al papel de los naipes. El verde tapete (`#006644`) identifica la marca y los botones principales. Los detalles de la baraja combinan dorado, rojo y azul. Las penalizaciones se muestran en rojo con signo positivo y las bonificaciones en verde con signo negativo.

Caprasimo se usa para la marca y los títulos. DM Sans se usa en los controles y datos. Los archivos de fuente y las licencias SIL Open Font License están en `assets/fonts/`.

## Fuentes de los recursos

- `assets/brand/icon-no-bg.svg` define la composición transparente. Al editar el SVG, mantén junto a él los recursos enlazados `comodin.png` y `oros.svg`.
- `assets/brand/comodin.png` contiene la ilustración del bufón.
- `scripts/escalera.mjs` dibuja las siete cartas. El marco continuo, los índices con remates y los medallones se trazan en SVG. El as lleva un perfil con cinta roja, banderas y hojas de laurel. Las monedas pequeñas llevan un escudo bicolor.
- `src/components/Brand.tsx` compone la portada con la ilustración, los destellos, el nombre y el descriptor.

## Generación

Ejecuta `npm run gen:icons` tras editar las fuentes de los recursos. El script `scripts/generate-icons.mjs` usa Sharp y sobrescribe estos derivados.

| Destino | Uso |
|---|---|
| `assets/brand/oros.svg` | Escalera simplificada para el icono |
| `assets/brand/icon.svg`, `mark.png`, `escalera.png` | Emblema con fondo, marca para cabeceras e ilustración de portada |
| `assets/icon.png` | Icono opaco de 1024 × 1024 |
| `assets/adaptive-icon.png` | Primer plano transparente con margen para la máscara de Android |
| `assets/splash-icon.png` | Emblema transparente para el arranque |
| `assets/web-icons/`, `assets/favicon.png` | Iconos web y de Apple |
| `public/assets/web-icons/`, `public/favicon.png` | Recursos del manifiesto web y del navegador |
| `assets/android/` | Icono de 512 × 512 y gráfico de 1024 × 500 para Google Play |

Si cambian los colores base, coordina `src/theme.ts`, el generador y `app.json`. El fondo de arranque también se usa en `public/index.html` y `public/manifest.json`.

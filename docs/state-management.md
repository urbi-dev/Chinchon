# State Management — Zustand Store

## Archivo

`src/state/game-store.ts` — `useGameStore`

## Estado

| Campo | Tipo | Default | Descripción |
|---|---|---|---|
| `gameId` | `string \| null` | `null` | Clave de la partida abierta |
| `name` | `string` | `""` | Nombre opcional |
| `players` | `Player[]` | `[]` | Todos los jugadores |
| `round` | `number` | `1` | Ronda actual |
| `history` | `RoundHistory[]` | `[]` | Histórico de puntuaciones por ronda |
| `currentRoundScores` | `Record<string, number>` | `{}` | Scores parciales de la ronda en curso |
| `rebuyLimit` | `number \| null` | `null` | Límite de reenganches (`null` = infinitos) |
| `scoreLimit` | `number` | `100` | Puntuación máxima antes de eliminación |
| `gameWinnerId` | `string \| null` | `null` | ID del ganador |
| `gameEnded` | `boolean` | `false` | Partida terminada |

## Persistencia

`src/state/saved-games.ts` usa AsyncStorage sin middleware. Las partidas nuevas tienen una clave independiente con el prefijo `chinchon:game:`. La clave original `chinchon-game` permanece en su sitio y se muestra como «Partida anterior» hasta que tenga fecha de actualización.

El tipo `GameState` de `src/types/index.ts` recoge los datos de una partida. `SavedGame` añade el identificador de almacenamiento y la fecha del último cambio. El catálogo y el estado de guardado se mantienen en memoria.

La app llama a `saveGame()` al empezar la partida, confirmar una puntuación, cerrar una ronda o declarar una victoria por chinchón. Cerrar el modal de puntos sin guardar descarta los cambios del modal.

Las escrituras y los borrados se ejecutan en orden. `listGames()` espera las escrituras pendientes, valida cada registro por separado y ordena las partidas por fecha de modificación. Si un registro está dañado, se conserva y se avisa en «Mis partidas».

La creación inicial debe guardarse antes de abrir la mesa. Si falla un guardado durante el juego, `SaveGuard` permite reintentar y pide confirmación para salir sin guardar.

## Acciones principales

### `addPlayer(name: string)`
Crea un `Player` con `id = Date.now().toString()` y lo añade al array.

### `removePlayer(id: string)`
Filtra el jugador del array y elimina su entrada en `currentRoundScores`.

### `updateRoundScore(playerId: string, amount: number)`
Acumula en `currentRoundScores[playerId]`. `amount` puede ser positivo o negativo.

### `nextRound()`
Ver `docs/scoring.md` para algoritmo completo.

### `chinchonWin(winnerId: string)`
Victoria instantánea: `gameWinnerId = winnerId`, `gameEnded = true`. Sin scoring.

### `loadGame(game)`
Restaura la partida elegida del catálogo y conserva su clave para los siguientes guardados.

### `startNewGame()`
Restablece la mesa en memoria sin borrar partidas. `beginGame(name)` asigna la nueva clave al confirmar la configuración.

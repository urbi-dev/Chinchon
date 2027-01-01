# Navegación

`src/navigation/index.tsx` declara las siete rutas de React Navigation y el tipo `ScreenProps`. Las pantallas interiores usan la cabecera de `Page`, en `src/components/Table.tsx`.

| Ruta | Función |
|---|---|
| Home | Nueva partida, reanudación, resultados guardados y guía rápida |
| SavedGames | Retomar partidas, consultar resultados y eliminar con confirmación |
| PlayerSetup | Añadir y quitar jugadores |
| Config | Nombre opcional, límite de puntos y reenganches |
| Game | Anotar puntos y cerrar la ronda |
| Classification | Clasificación provisional o resultado final |
| ScoreHistory | Puntos por ronda y total tras los reenganches |

Al empezar una partida, el navegador conserva Inicio y Partida en la pila. «Guardar y salir» devuelve al inicio o a la lista desde la que se abrió la mesa. Ambas pantallas actualizan sus datos al recuperar el foco.

«Continuar partida» abre la partida en curso con cambios más recientes. Si solo hay partidas finalizadas, «Ver resultados» abre la última. «Partidas guardadas» permite elegir cualquier partida y muestra las finalizadas en una sección aparte.

La mesa abre el historial con el reloj y la clasificación con el trofeo. Cerrar una ronda también abre la clasificación. Desde ella se puede consultar el historial o continuar en la mesa.

Una victoria por puntos o por chinchón abre los resultados finales. Las partidas finalizadas siguen disponibles con su historial hasta que se eliminen expresamente.

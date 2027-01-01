# Navegación

`src/navigation/index.tsx` declara las seis rutas de React Navigation y el tipo `ScreenProps`. Las pantallas interiores usan la cabecera de `Page`, en `src/components/Table.tsx`.

| Ruta | Función |
|---|---|
| Home | Nueva partida, reanudación, resultados guardados y guía rápida |
| PlayerSetup | Añadir y quitar jugadores |
| Config | Configurar los puntos y reenganches |
| Game | Anotar puntos y cerrar la ronda |
| Classification | Clasificación provisional o resultado final |
| ScoreHistory | Puntos por ronda y total tras los reenganches |

Al empezar una partida, el navegador conserva Inicio y Partida en la pila. Volver desde la mesa lleva al inicio. Al recuperar el foco, Inicio consulta la partida guardada.

La mesa abre el historial con el reloj y la clasificación con el trofeo. Cerrar una ronda también abre la clasificación. Desde ella se puede consultar el historial o continuar en la mesa.

Una victoria por puntos o por chinchón abre los resultados finales. Se puede volver al inicio y consultar los resultados guardados hasta que se confirme una nueva partida.

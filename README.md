# La cripta de hierro

Un mini roguelite de fantasía oscura: fija símbolos en una máquina de cinco rodillos, construye una estrategia y sobrevive a cinco encuentros. Empiezas con 40 de vida y recuperas 8 al bajar cada piso.

## Cómo jugar

1. Pulsa **Girar** y vuelve a pulsarlo para detener cada rodillo.
2. Antes de girar, haz clic en hasta **dos rodillos** para reservar sus símbolos. Haz clic otra vez para liberarlos. También puedes reservarlos con las teclas 1–5, o con Tab y Enter/Espacio.
3. Las dagas y espadas hacen daño; los escudos reducen el siguiente golpe; las pociones curan; las fichas dan oro; las calaveras potencian la maldición del enemigo.
4. Los símbolos tienen probabilidades distintas: daga 21%, espada 16%, escudo 17%, poción 14%, ficha 16%, calavera 10% y comodín 6%. El comodín copia el símbolo de mayor valor de la tirada.
5. Dos símbolos iguales mejoran su efecto. Tres iguales activan un crítico. Tres consecutivos en la fila central dan +8 daño; cinco iguales hacen jackpot: +20 daño y +20 fichas. Encadena críticos para ganar +3 daño por racha, hasta +12. El comodín también puede completar líneas y jackpots.
6. Al derrotar a un enemigo, escoge una de tres reliquias aleatorias para cambiar tu configuración. Cada enemigo tiene una regla propia, visible sobre la escena.
7. Elige **Reto diario** para jugar la misma secuencia que el resto de jugadores. Al terminar, comparte tu resultado desde el móvil o copia el reto con su enlace reproducible.

Los rodillos avanzan a un ritmo legible para que puedas elegir cuándo fijar cada uno. La racha de críticos acumula hasta +12 daño. Entre combates aparecen tres reliquias aleatorias. El tono del escenario cambia en cada piso. Las teclas 1–5 reservan o liberan rodillos; la barra espaciadora inicia el giro o fija el siguiente. **Sonido** activa efectos generados localmente. **Pantalla** cambia a pantalla completa. El récord y la preferencia de sonido se guardan en el almacenamiento local del navegador.

El reto usa la fecha de Madrid como semilla y fija el resultado de cada rodillo antes de animarlo, así que los tiempos de parada y el rendimiento del dispositivo no cambian la tirada diaria. El enlace `?daily=AAAA-MM-DD` vuelve a abrir el reto de esa fecha. La racha diaria se guarda en el dispositivo y avanza al terminar un reto; los resultados compartidos no se envían a un servidor.

## Ejecutar

Abre `index.html` en un navegador moderno o sirve la carpeta con un servidor local para habilitar el modo sin conexión instalable. El juego no requiere paquetes ni servicios externos: el estilo está en `style.css`, las reglas en `game.js`, y sus gráficos y sprites en `assets/`.

## Licencias

El juego funciona completamente sin servicios externos; al servirlo en localhost, el service worker guarda la partida y los recursos para jugar sin conexión. El icono de la aplicación está dibujado en SVG en el propio proyecto.

Los créditos y las licencias de cada recurso gráfico están en [`assets/CREDITS.md`](assets/CREDITS.md). Los sprites externos incluidos se distribuyen bajo CC0.

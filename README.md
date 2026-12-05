# La cripta de hierro

Un roguelite de fantasía oscura sobre una máquina maldita. Empiezas con un rodillo y una aventurera; derrota grupos de enemigos, recluta clases distintas, equipa reliquias y conquista seis regiones. La cuadrilla puede desbloquear hasta cinco rodillos durante cada partida.

## Cómo jugar

1. Pulsa **Girar** para lanzar los rodillos y vuelve a pulsarlo para fijar cada símbolo.
2. Empiezas con **un rodillo**. Después de cada victoria, la tienda ofrece el siguiente; puedes llegar a cinco. Cuando tengas dos o más, haz clic en un rodillo o usa 1–5 para reservar hasta dos símbolos entre turnos.
3. Las dagas y espadas hacen daño; los escudos reducen el siguiente golpe; las pociones curan; las fichas dan oro; las calaveras potencian la maldición del enemigo.
4. Los símbolos tienen probabilidades distintas: daga 21%, espada 16%, escudo 17%, poción 14%, ficha 16%, calavera 10% y comodín 6%. El comodín copia el símbolo de mayor valor de la tirada.
5. Dos símbolos iguales mejoran su efecto. Tres iguales activan un crítico. Tres consecutivos dan +8 daño; cinco iguales hacen jackpot: +20 daño y +20 fichas. Encadena críticos para ganar hasta +12 daño. El comodín puede completar líneas y jackpots.
6. Al derrotar a un grupo, la tienda ofrece un rodillo, un recluta, equipo y una mejora. Recluta hasta cuatro miembros: el templario mejora armas, el obispo cura, el monje refuerza escudos, el guardián amortigua golpes y el corista gana fichas.
7. Explora seis regiones con arquitectura y enemigos distintos: osario, claustro, nave, catacumbas, bastión y el trono final. Cada grupo tiene una regla de combate que se muestra sobre la escena.
8. Elige **Reto diario** para compartir una secuencia por turno entre todos. El resultado no depende del tiempo que tardes en fijar cada rodillo. Al terminar, comparte el reto con su enlace reproducible.

Los rodillos avanzan a un ritmo legible para que puedas elegir cuándo fijar cada uno. La racha de críticos acumula hasta +12 daño. Entre combates, elige una oferta de la tienda para reclutar, equipar o mejorar la máquina. Las teclas 1–5 reservan o liberan rodillos; la barra espaciadora inicia el giro o fija el siguiente. **Sonido** activa efectos generados localmente. **Pantalla** cambia a pantalla completa. El récord y la preferencia de sonido se guardan en el almacenamiento local del navegador.

El reto usa la fecha de Madrid como semilla y fija el resultado de cada rodillo antes de animarlo, así que los tiempos de parada y el rendimiento del dispositivo no cambian la tirada diaria. El enlace `?daily=AAAA-MM-DD` vuelve a abrir el reto de esa fecha. La racha diaria se guarda en el dispositivo y avanza al terminar un reto; los resultados compartidos no se envían a un servidor.

## Ejecutar

Abre `index.html` en un navegador moderno o sirve la carpeta con un servidor local para habilitar el modo sin conexión instalable. El juego no requiere paquetes ni servicios externos: el estilo está en `style.css`, las reglas en `game.js`, y sus gráficos y sprites en `assets/`.

## Licencias

El juego funciona completamente sin servicios externos; al servirlo en localhost, el service worker guarda la partida y los recursos para jugar sin conexión. El icono de la aplicación está dibujado en SVG en el propio proyecto.

Los créditos y las licencias de cada recurso gráfico están en [`assets/CREDITS.md`](assets/CREDITS.md). Los sprites externos incluidos se distribuyen bajo CC0.

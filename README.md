# TaleFor2 — Juegos en Red

Proyecto desarrollado para la asignatura **Juegos en Red** de la Universidad Rey Juan Carlos (URJC).

## Descripción

TaleFor2 es un videojuego cooperativo 2D de supervivencia, inspirado en las mecánicas de esquivar obstáculos de **Undertale**.

Dos jugadores deberán colaborar para sobrevivir durante 2 minutos dentro de una arena compartida, evitando los diferentes obstáculos que aparecen a lo largo de la partida.

Ambos jugadores comparten una misma barra de salud, por lo que deberán coordinar sus movimientos, evitar recibir daño y aprovechar los efectos beneficiosos para conseguir la victoria.

El videojuego cuenta con una estética pixel-art sencilla, con el objetivo de facilitar la identificación de los personajes y obstáculos.

## Características principales

- **Cooperativo para dos jugadores:** ambos deberán colaborar para sobrevivir.
- **Salud compartida:** los jugadores disponen de 20 puntos de salud en conjunto.
- **Movimiento libre:** ambos jugadores pueden desplazarse dentro de una arena limitada.
- **Obstáculos variados:** flechas de diferentes colores y barras móviles.
- **Efectos especiales:** daño, curación, ralentización y aceleración.
- **Invulnerabilidad temporal:** después de recibir daño, el jugador dispone de 2 segundos de protección.
- **Supervivencia por tiempo:** los jugadores ganan si sobreviven durante 120 segundos.
- **Dificultad progresiva:** aumenta la cantidad de flechas generadas conforme avanza la partida.
- **Interfaz:** barra de salud compartida y temporizador.
- **Sonido:** música en el menú y efectos sonoros durante la partida.
- **Escenas:** inicio de sesión, menú principal, partida, pausa, victoria, derrota, configuración, controles, créditos y desconexión.
- **Configuración:** personalización del volumen y los controles.
- **Usuarios:** inicio de sesión mediante nickname.
- **Estadísticas:** partidas finalizadas, victorias y mejor HP.
- **Comunicación cliente-servidor:** API REST para gestionar usuarios, sesiones y partidas.
- **Gestión de conexiones:** detección de desconexiones y reconexión automática.

## Tecnologías utilizadas

- JavaScript.
- Phaser 3.
- HTML y CSS.
- Vite.
- Node.js y npm.
- Aseprite.
- Git y GitHub.
- Express.
- HTTP y API REST.
- JSON para el almacenamiento de usuarios y estadísticas.

## Instalación y ejecución

Es necesario tener instalados Node.js y npm.

Desde la carpeta raíz del repositorio, instalar las dependencias:

```bash
cd TaleFor2
npm install
```

### Servidor

Desde la carpeta TaleFor2:

```bash
node server/index.js
```

El servidor se ejecutará en el puerto 3000.

### Cliente

Abrir otra terminal y, desde la raíz del repositorio, ejecutar:

```bash
cd TaleFor2
npm run dev
```

Abrir en el navegador la dirección indicada por Vite.

Ambos procesos deben permanecer activos durante la ejecución del videojuego.

## Controles

| Acción | Teclas |
|---|---|
| Jugador 1 (Magenta) | WASD |
| Jugador 2 (Cian) | Flechas direccionales |
| Iniciar partida | ENTER |
| Pausar o reanudar | ESC |
| Activar o desactivar sonido durante la partida | M |
| Volver al menú desde pausa o pantalla final | M |
| Volver a jugar desde la pantalla final | ENTER |

Los controles de movimiento pueden modificarse y restablecerse desde el menú de configuración.

## Modalidades de juego

**Fase 2 — Multijugador local**

Los dos jugadores comparten un mismo ordenador, teclado y pantalla.

**Fase 3 — Comunicación mediante API REST**

El videojuego mantiene el multijugador local e incorpora un servidor para gestionar usuarios, sesiones, salud, tiempo de partida y estadísticas.

**Fase 4 — Multijugador en red**

Se plantea implementar WebSockets para permitir que ambos jugadores jueguen desde diferentes ordenadores, sincronizando el estado de la partida en tiempo real.

## Documentación

El documento completo de diseño del videojuego se encuentra disponible en:

**[Consultar GDD](GDD.md)**

## API REST

El servidor está desarrollado mediante Express y se organiza en rutas, controladores y servicios.

El cliente realiza las peticiones HTTP mediante la clase ConnectionManager. Vite redirige las peticiones a /api hacia el servidor Express.

### Endpoints

| Método | Ruta | Función |
|---|---|---|
| GET | /api/health | Comprobar el estado del servidor |
| GET | /api/users | Consultar los usuarios |
| GET | /api/users/:id | Consultar un usuario |
| POST | /api/users | Registrar un usuario |
| POST | /api/sessions | Iniciar sesión mediante nickname |
| PUT | /api/sessions/:id | Mantener activa una sesión |
| DELETE | /api/sessions/:id | Cerrar una sesión |
| POST | /api/matches | Crear una partida |
| GET | /api/matches/:id | Consultar el estado de una partida |
| PUT | /api/matches/:id | Actualizar la salud o el tiempo de una partida |

Los usuarios y sus estadísticas se almacenan en el archivo `TaleFor2/server/data/users.json`. Las sesiones y partidas se mantienen en memoria durante la ejecución del servidor.

El cliente comprueba la conexión cada 3 segundos. El servidor elimina las sesiones que llevan más de 10 segundos sin actividad.

## Estado del proyecto

- Fase 1 — Diseño y documentación: completada.
- Fase 2 — Implementación del videojuego local: completada.
- Fase 3 — Comunicación mediante API REST: implementada.

## Integrantes — Grupo D

- Sebastián Soria.
- Benjamín Agüera.
- Marcos Varona.

## Presentación

- [Presentación de la Fase 1](TaleFor2%20-%20GDD%20-%20Presentación.pptx).
- [Presentación de la Fase 2](TaleFor2%20-%20Fase%202.pptx).
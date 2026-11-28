# 🃏 Blackjack Vite

Juego clásico de Blackjack (21) desarrollado con JavaScript moderno (ES6+), empaquetado con **Vite** y estilizado con **Bootstrap 5**. El proyecto sigue una arquitectura modular separada por casos de uso (`usecases`) para facilitar el mantenimiento y la escalabilidad del código.

## 🚀 Tecnologías utilizadas

* **JavaScript (ES6+)** — Lógica del juego, manipulación del DOM y módulos ES.
* **Vite** — Entorno de desarrollo rápido y empaquetador.
* **Bootstrap 5** — Diseño responsivo y estilos de botones/contenedores.
* **Underscore.js** — Utilidad `_.shuffle()` para barajar el mazo de cartas de forma aleatoria.
* abrir proyecto npm run dev

## 📂 Estructura del proyecto

```text
blackjack-vite/
├── public/
│   └── assets/
│       └── cartas/          # Imágenes de la baraja (2C.png, AS.png, etc.)
├── src/
│   ├── blackjack/
│   │   ├── usecases/
│   │   │   ├── crear-carta-html.js   # Genera el elemento <img> de cada carta
│   │   │   ├── crear-deck.js         # Construye y baraja el mazo de 52 cartas
│   │   │   ├── pedir-carta.js        # Extrae una carta del mazo
│   │   │   ├── turno-computadora.js  # Lógica automatizada de la banca
│   │   │   ├── valor-carta.js        # Calcula el puntaje de cada carta
│   │   │   └── index.js              # Archivo barril (barrel file) de exportaciones
│   │   └── index.js                  # Controlador principal y eventos del DOM
│   ├── style.css                     # Estilos personalizados del tablero y cartas
│   └── main.js                       # Punto de entrada de la aplicación
├── index.html
├── package.json
└── README.md
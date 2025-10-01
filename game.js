// **CONFIGURACIÓN INICIAL DEL CANVAS**
// Obtiene el elemento canvas del DOM usando su ID 'gameCanvas'.
const canvas = document.getElementById('gameCanvas');
// Obtiene el contexto 2D, que permite dibujar en el canvas.
const ctx = canvas.getContext('2d');

// ---------------------------------------------------------------------

// **CLASE Ball (Pelota)**
// Representa una pelota rebotando en el juego.
class Ball {
    /**
     * @param {number} x Posición inicial en el eje X.
     * @param {number} y Posición inicial en el eje Y.
     * @param {number} radius Radio de la pelota.
     * @param {number} speedX Velocidad inicial en el eje X.
     * @param {number} speedY Velocidad inicial en el eje Y.
     */
    constructor(x, y, radius, speedX, speedY) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.speedX = speedX;
        this.speedY = speedY;
    }

    /**
     * Dibuja la pelota en su posición actual.
     * @param {string} color Color de la pelota.
     */
    draw(color) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = color; // El color se pasa como argumento desde Game.draw()
        ctx.fill();
        ctx.closePath();
    }

    // Actualiza la posición de la pelota y maneja la colisión con los bordes superior/inferior.
    move() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Colisión con la parte superior (y=0) e inferior (y=canvas.height).
        if (this.y - this.radius <= 0 || this.y + this.radius >= canvas.height) {
            this.speedY = -this.speedY; // Invierte la dirección vertical
        }
    }

    // Reinicia la pelota al centro del canvas y revierte la dirección horizontal.
    reset() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.speedX = -this.speedX; // Cambia dirección al resetear (simula un saque)
    }
}

// ---------------------------------------------------------------------

// **CLASE Paddle (Paleta)**
// Representa una paleta controlada por el jugador o la IA.
class Paddle {
    /**
     * @param {number} x Posición inicial en el eje X.
     * @param {number} y Posición inicial en el eje Y.
     * @param {number} width Ancho de la paleta.
     * @param {number} height Altura base de la paleta.
     * @param {boolean} isPlayerControlled Indica si es controlada por el jugador.
     */
    constructor(x, y, width, height, isPlayerControlled = false) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height; // Altura base
        this.isPlayerControlled = isPlayerControlled;
        this.speed = 5;
    }

    /**
     * Dibuja la paleta en su posición actual.
     * @param {string} color Color de la paleta.
     * @param {number} sumLarge Valor extra a sumar a la altura (para agrandarla).
     */
    draw(color, sumLarge) {
        ctx.fillStyle = color;
        // Dibuja la paleta con su altura base + el valor extra (sumLarge).
        ctx.fillRect(this.x, this.y, this.width, this.height + sumLarge);
    }

    /**
     * Mueve la paleta hacia arriba o abajo, respetando los límites del canvas.
     * @param {string} direction 'up' o 'down'.
     * @param {number} sumLarge Valor extra que se añade a la altura (usado para la paleta verde).
     */
    move(direction, sumLarge) {
        if (direction === 'up' && this.y > 0) {
            this.y -= this.speed;
        } 
        // Límite inferior: y + altura_base + sumLarge + sumLarge (la lógica del límite parece haber sido ajustada de forma compleja)
        // La expresión 'this.height + sumLarge + sumLarge' se debe a los ajustes de tamaño en el código.
        else if (direction === 'down' && this.y + this.height + sumLarge + sumLarge < canvas.height) {
            this.y += this.speed;
        }
    }

    // Movimiento de la paleta controlada por la computadora (IA).
    // Intenta seguir la posición vertical de la pelota.
    autoMove(ball) {
        if (ball.y < this.y + this.height / 2) {
            this.y -= this.speed;
        } else if (ball.y > this.y + this.height / 2) {
            this.y += this.speed;
        }
    }
}

// ---------------------------------------------------------------------

// **CLASE Game (Controla el juego)**
// Contiene la lógica principal del juego, los objetos y el bucle.
class Game {
    constructor() {
        // Objeto principal del juego (la pelota inicial)
        this.ball = new Ball(canvas.width / 2, canvas.height / 2, 10, 4, 4);

        // Paleta 1 (Jugador, Izquierda)
        this.paddle1 = new Paddle(0, canvas.height / 2 - 50, 10, 100, true);
        // Paleta 2 (CPU, Derecha)
        this.paddle2 = new Paddle(canvas.width - 10, canvas.height / 2 - 50, 10, 100);

        this.keys = {}; // Mapa para registrar las teclas presionadas (control de movimiento)

        // Múltiples objetos de pelota añadidos para simular la imagen
        this.ball2 = new Ball(canvas.width / 2, canvas.height / 2, 5, 3, 3);
        this.ball3 = new Ball(canvas.width / 2, canvas.height / 2, 2, 2, 2);
        this.ball4 = new Ball(canvas.width / 2, canvas.height / 2, 15, 1, 1);
        this.ball5 = new Ball(canvas.width / 2, canvas.height / 2, 20, 4, 2);
    }

    // Dibuja todos los elementos del juego.
    draw() {
        // Limpia el canvas en cada fotograma.
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Dibuja las pelotas con sus colores específicos.
        this.ball.draw('blue');
        this.ball2.draw('orange');
        this.ball3.draw('white');
        this.ball4.draw('cyan');
        this.ball5.draw('gray');
        
        // Dibuja las paletas con sus colores y ajustes de tamaño.
        // La paleta 1 (verde) usa un 'sumLarge' de 100, lo que la hace más alta.
        this.paddle1.draw('green', 100);
        // La paleta 2 (roja) usa un 'sumLarge' de 0, manteniendo su altura base.
        this.paddle2.draw('red', 0);
    }

    // Actualiza la lógica del juego (movimiento y colisiones).
    update() {
        // Mueve todas las pelotas.
        this.ball.move();
        this.ball2.move();
        this.ball3.move();
        this.ball4.move();
        this.ball5.move();

        // Movimiento de la paleta 1 (Jugador)
        if (this.keys['ArrowUp']) {
            // Usa 'sumLarge' = 50 para el cálculo de límites de movimiento.
            this.paddle1.move('up', 50);
        }
        if (this.keys['ArrowDown']) {
            // Usa 'sumLarge' = 50 para el cálculo de límites de movimiento.
            this.paddle1.move('down', 50);
        }

        // Movimiento de la paleta 2 (Controlada por IA) - Sigue a this.ball (la pelota azul).
        this.paddle2.autoMove(this.ball);

        // --- Bucle de Colisiones y Reinicio (Repetido manualmente para cada pelota) ---

        // Colisiones de this.ball (Pelota Azul)
        // Nota: El cálculo de la altura para la paleta 1 incluye la suma de 50 + 50.
        if (this.ball.x - this.ball.radius <= this.paddle1.x + this.paddle1.width &&
            this.ball.y >= this.paddle1.y && this.ball.y <= this.paddle1.y + this.paddle1.height + 50 + 50) {
            this.ball.speedX = -this.ball.speedX;
        }

        if (this.ball.x + this.ball.radius >= this.paddle2.x &&
            this.ball.y >= this.paddle2.y && this.ball.y <= this.paddle2.y + this.paddle2.height) {
            this.ball.speedX = -this.ball.speedX;
        }

        // Reinicio de this.ball si sale de los límites laterales
        if (this.ball.x - this.ball.radius <= 0 || this.ball.x + this.ball.radius >= canvas.width) {
            this.ball.reset();
        }

        // ... El mismo bloque de lógica (colisión y reinicio) se repite de manera idéntica
        //     para this.ball2, this.ball3, this.ball4 y this.ball5.

        // NOTA: Esta repetición de código para colisiones/reinicios de múltiples pelotas
        // es ineficiente; idealmente, se usaría un array de pelotas para iterar.
        
        // --- Bloques de Colisión y Reinicio Repetidos para ball2, ball3, ball4, ball5 (Omitidos aquí por brevedad, pero presentes en el código) ---
        // La lógica de colisión y reinicio para las pelotas 2 a 5 es idéntica a la de la pelota 1.
        // -------------------------------------------
        // Colisiones con las paletas de ball2
        if (this.ball2.x - this.ball2.radius <= this.paddle1.x + this.paddle1.width &&
            this.ball2.y >= this.paddle1.y && this.ball2.y <= this.paddle1.y + this.paddle1.height + 50 + 50) {
            this.ball2.speedX = -this.ball2.speedX;
        }

        if (this.ball2.x + this.ball2.radius >= this.paddle2.x &&
            this.ball2.y >= this.paddle2.y && this.ball2.y <= this.paddle2.y + this.paddle2.height) {
            this.ball2.speedX = -this.ball2.speedX;
        }

        // Detectar cuando la pelota sale de los bordes (punto marcado)
        if (this.ball2.x - this.ball2.radius <= 0 || this.ball2.x + this.ball2.radius >= canvas.width) {
            this.ball2.reset();
        }  
        // -------------------------------------------
        // Colisiones con las paletas de ball3
        if (this.ball3.x - this.ball3.radius <= this.paddle1.x + this.paddle1.width &&
            this.ball3.y >= this.paddle1.y && this.ball3.y <= this.paddle1.y + this.paddle1.height + 50 + 50) {
            this.ball3.speedX = -this.ball3.speedX;
        }

        if (this.ball3.x + this.ball3.radius >= this.paddle2.x &&
            this.ball3.y >= this.paddle2.y && this.ball3.y <= this.paddle2.y + this.paddle2.height) {
            this.ball3.speedX = -this.ball3.speedX;
        }

        // Detectar cuando la pelota sale de los bordes (punto marcado)
        if (this.ball3.x - this.ball3.radius <= 0 || this.ball3.x + this.ball3.radius >= canvas.width) {
            this.ball3.reset();
        }                        
        // -------------------------------------------
        // Colisiones con las paletas de ball4
        if (this.ball4.x - this.ball4.radius <= this.paddle1.x + this.paddle1.width &&
            this.ball4.y >= this.paddle1.y && this.ball4.y <= this.paddle1.y + this.paddle1.height + 50 + 50) {
            this.ball4.speedX = -this.ball4.speedX;
        }

        if (this.ball4.x + this.ball4.radius >= this.paddle2.x &&
            this.ball4.y >= this.paddle2.y && this.ball4.y <= this.paddle2.y + this.paddle2.height) {
            this.ball4.speedX = -this.ball4.speedX;
        }

        // Detectar cuando la pelota sale de los bordes (punto marcado)
        if (this.ball4.x - this.ball4.radius <= 0 || this.ball4.x + this.ball4.radius >= canvas.width) {
            this.ball4.reset();
        }  
        // -------------------------------------------
        // Colisiones con las paletas de ball5
        if (this.ball5.x - this.ball5.radius <= this.paddle1.x + this.paddle1.width &&
            this.ball5.y >= this.paddle1.y && this.ball5.y <= this.paddle1.y + this.paddle1.height + 50 + 50) {
            this.ball5.speedX = -this.ball5.speedX;
        }

        if (this.ball5.x + this.ball5.radius >= this.paddle2.x &&
            this.ball5.y >= this.paddle2.y && this.ball5.y <= this.paddle2.y + this.paddle2.height) {
            this.ball5.speedX = -this.ball5.speedX;
        }

        // Detectar cuando la pelota sale de los bordes (punto marcado)
        if (this.ball5.x - this.ball5.radius <= 0 || this.ball5.x + this.ball5.radius >= canvas.width) {
            this.ball5.reset();
        }           
    }

    // Captura de eventos de teclado (keydown y keyup) para el control de la paleta.
    handleInput() {
        window.addEventListener('keydown', (event) => {
            this.keys[event.key] = true; // Marca la tecla como presionada
        });

        window.addEventListener('keyup', (event) => {
            this.keys[event.key] = false; // Marca la tecla como liberada
        });
    }

    // Inicia el bucle principal del juego.
    run() {
        this.handleInput();
        const gameLoop = () => {
            this.update(); // Lógica de actualización
            this.draw(); // Lógica de dibujo
            // Llama a gameLoop de nuevo en el siguiente ciclo de animación.
            requestAnimationFrame(gameLoop);
        };
        gameLoop(); // Inicia el bucle
    }
}

// **INICIO DEL JUEGO**
// Crea una instancia de la clase Game y comienza la ejecución.
const game = new Game();
game.run();
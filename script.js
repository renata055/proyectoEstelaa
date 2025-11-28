function mostrarSeccion(id) {
  document.querySelectorAll('.seccion').forEach(sec => sec.classList.remove('activa'));
  document.getElementById(id).classList.add('activa');
}
// === Fondo interactivo con partículas ===
const canvas = document.getElementById('Canvas');
const ctx = canvas.getContext('2d');

const NUM_PARTICULAS = 40;
const TAMAÑO_PARTICULA = 50;
const RADIO_REPULSION = 35;
const FUERZA_REPULSION = 10;
const IMAGEN = new Image();
IMAGEN.src = 'https://cdn-icons-png.flaticon.com/128/1221/1221984.png';

let mouse = { x: null, y: null };

const COLORES = ['#a45d06', '#d58625', '#7e531f'];
let particulas = [];

window.addEventListener('mousemove', (event) => {
  mouse.x = event.x;
  mouse.y = event.y;
});

window.addEventListener('mouseout', () => {
  mouse.x = null;
  mouse.y = null;
});

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particula {
  constructor(x, y, color, tamaño) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.tamaño = tamaño;
    this.velocidadY = Math.random() * 0.375 + 0.275;
    this.velocidadX = (Math.random() - 0.5) * 0.5;
  }

  actualizar() {
    this.y += this.velocidadY;
    this.x += this.velocidadX;

    if (mouse.x !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distancia = Math.sqrt(dx * dx + dy * dy);
      if (distancia < RADIO_REPULSION) {
        const fuerza = FUERZA_REPULSION / distancia;
        this.x += dx * fuerza;
        this.y += dy * fuerza;
      }
    }

    if (this.y > canvas.height || this.x < -this.tamaño || this.x > canvas.width) {
      this.reiniciar();
    }
  }

  dibujar() {
    ctx.drawImage(IMAGEN, this.x, this.y, this.tamaño, this.tamaño);
  }

  reiniciar() {
    this.x = Math.random() * canvas.width;
    this.y = -this.tamaño;
    this.color = COLORES[Math.floor(Math.random() * COLORES.length)];
    this.velocidadY = Math.random() * 0.5 + 0.5;
    this.velocidadX = (Math.random() - 0.5) * 0.5;
  }
}

function inicializarParticulas() {
  for (let i = 0; i < NUM_PARTICULAS; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const color = COLORES[Math.floor(Math.random() * COLORES.length)];
    particulas.push(new Particula(x, y, color, TAMAÑO_PARTICULA));
  }
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particulas.forEach(p => {
    p.actualizar();
    p.dibujar();
  });
  window.requestAnimationFrame(animar);
}

inicializarParticulas();
animar();
let img = 1;
const total = 10;

function siguiente() {
  img = img === total ? 1 : img + 1;
  document.getElementById("img" + img).checked = true;
}

function anterior() {
  img = img === 1 ? total : img - 1;
  document.getElementById("img" + img).checked = true;
}
/* traductor  */
  /* Script del traductor */
    // Esta función inicializa el traductor de Google
    function googleTranslateElementInit() {
      new google.translate.TranslateElement({
          pageLanguage: 'es', // Idioma original de la página
          includedLanguages: 'es,en,fr,it,de,pt', // Idiomas disponibles para traducir
          layout: google.translate.TranslateElement.InlineLayout.SIMPLE // Diseño simple del traductor
        },
        'google_translate_element' // ID del contenedor donde se mostrará el traductor
    )}
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const message = "Feliz Aniversário Príncipe";
const fontSize = 40;

ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.font = `bold ${fontSize}px Arial`;
ctx.textAlign = 'center';
ctx.fillStyle = 'white';
ctx.fillText(message, canvas.width / 2, canvas.height / 2);

const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);

let particlesArray = [];

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 2;
    this.baseX = x;
    this.baseY = y;
    this.color = Math.random() > 0.5 ? "#b19cd9" : "#ffef6f"; // roxo ou amarelo
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
  }

  update() {
    this.draw();
  }
}

function init() {
  particlesArray = [];
  for (let y = 0; y < textCoordinates.height; y += 3) {
    for (let x = 0; x < textCoordinates.width; x += 3) {
      const index = (y * 4 * textCoordinates.width) + (x * 4);
      if (textCoordinates.data[index + 3] > 128) {
        let positionX = x;
        let positionY = y;
        particlesArray.push(new Particle(positionX, positionY));
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
  }
  requestAnimationFrame(animate);
}

init();
animate();

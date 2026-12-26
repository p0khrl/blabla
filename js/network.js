// moving dots in the background
const canvas = document.getElementById('net');
const ctx = canvas.getContext('2d');
let dots = [];

function setup() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(90, Math.max(30, Math.floor(canvas.width * canvas.height / 18000)));

  dots = [];
  for (let i = 0; i < count; i++) {
    dots.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      dx: Math.random() - 0.5,
      dy: Math.random() - 0.5,
      r: 2 + Math.random() * 5
    });
  }
}

function draw() {
  const color = getComputedStyle(document.documentElement).getPropertyValue('--line');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  dots.forEach(function (a, i) {
    a.x += a.dx;
    a.y += a.dy;
    if (a.x < 0 || a.x > canvas.width) a.dx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.dy *= -1;

    ctx.fillStyle = `rgba(${color}, 0.5)`;
    ctx.beginPath();
    ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < dots.length; j++) {
      const b = dots[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 160) {
        ctx.strokeStyle = `rgba(${color}, ${(1 - dist / 160) * 0.3})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(draw);
}

window.addEventListener('resize', setup);
setup();
draw();

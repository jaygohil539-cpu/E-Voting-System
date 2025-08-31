let votes = { Alice: 0, Bob: 0, Charlie: 0 };
const form = document.getElementById("voteForm");
const msg = document.getElementById("voteMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const choice = document.querySelector("input[name='candidate']:checked");

  if (choice) {
    votes[choice.value]++;
    msg.innerText = `✅ Your vote for ${choice.value} has been recorded.`;
    updateResults();
  } else {
    msg.innerText = "⚠ Please select a candidate before submitting.";
  }
});

function updateResults() {
  let total = votes.Alice + votes.Bob + votes.Charlie;
  if (total === 0) return;

  document.getElementById("aliceBar").style.width =
    (votes.Alice / total) * 100 + "%";
  document.getElementById("bobBar").style.width =
    (votes.Bob / total) * 100 + "%";
  document.getElementById("charlieBar").style.width =
    (votes.Charlie / total) * 100 + "%";
}

/* ===== Scroll Fade-in Animation ===== */
const sections = document.querySelectorAll("section");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  sections.forEach((sec) => {
    const secTop = sec.getBoundingClientRect().top;
    if (secTop < windowHeight - 100) {
      sec.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ===== Particle Background ===== */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = 2;
    this.dx = (Math.random() - 0.5) * 1;
    this.dy = (Math.random() - 0.5) * 1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;
    if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.dy *= -1;
    this.draw();
  }
}

function init() {
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.update();
    for (let j = i; j < particles.length; j++) {
      let dx = p.x - particles[j].x;
      let dy = p.y - particles[j].y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 100) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});
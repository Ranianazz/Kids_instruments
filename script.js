document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("sparkleCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const sparkles = [];
  const colors = ["#ff4081", "#ffeb3b", "#4caf50", "#2196f3"];

  class Sparkle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 10 + 5;
      this.speedX = Math.random() * 4 - 2;
      this.speedY = Math.random() * 4 - 2;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.life = 0;
      this.maxLife = Math.random() * 30 + 30;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      this.size *= 0.95;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = 1 - this.life / this.maxLife;
      ctx.fill();
      ctx.closePath();
    }
  }

  function createSparkle(e) {
    const x = e.clientX || e.touches[0].clientX;
    const y = e.clientY || e.touches[0].clientY;
    for (let i = 0; i < 5; i++) {
      sparkles.push(new Sparkle(x, y));
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparkles.forEach((sparkle, index) => {
      sparkle.update();
      sparkle.draw();
      if (sparkle.life > sparkle.maxLife) {
        sparkles.splice(index, 1);
      }
    });
    requestAnimationFrame(animate);
  }

  document.addEventListener("click", createSparkle);
  document.addEventListener("touchstart", createSparkle);
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  animate();
});

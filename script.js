window.addEventListener('load', () => {
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let particles = [];
    const particleCount = 100;

    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                speedX: (Math.random() - 0.5) * 0.1,
                speedY: (Math.random() - 0.5) * 0.1,
                alpha: Math.random() * 0.8 + 0.2
            });
        }
    }

    let gradient;
    function createGradient() {
        gradient = ctx.createLinearGradient(canvas.width / 2, 0, canvas.width / 2, canvas.height);
        gradient.addColorStop(0, '#001033');     
        gradient.addColorStop(0.5, '#000000');    
        gradient.addColorStop(1, '#001033');      
    }
    createGradient();

    window.addEventListener('resize', () => {
        resizeCanvas();
        createGradient();
    });

    function drawParticles() {
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const time = Date.now() * 0.00;

        particles.forEach((p, i) => {
            const flicker = 0.5 + 0.5 * Math.sin(time + i);
            const alpha = Math.min(1, Math.max(0.3, p.alpha * flicker * 1.5));

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.shadowColor = `rgba(100, 100, 255, ${alpha})`;
            ctx.shadowBlur = 6;
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0) p.x = canvas.width;
            else if (p.x > canvas.width) p.x = 0;

            if (p.y < 0) p.y = canvas.height;
            else if (p.y > canvas.height) p.y = 0;
        });

        requestAnimationFrame(drawParticles);
    }

    createParticles();
    drawParticles();


    const faders = document.querySelectorAll('.fade-in');
    window.addEventListener('scroll', () => {
        faders.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                el.style.animationPlayState = 'running';
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-button");
  const menuList = document.querySelector(".menu-list");

  menuButton.addEventListener("click", () => {
    menuList.classList.toggle("show");
  });
});
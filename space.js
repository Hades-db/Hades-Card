const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

const calmMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let stars = [];
let planets = [];
let width = 0;
let height = 0;

// Мышь: звёзды сдвигаются за ней, а рядом с курсором собираются в созвездия
const mouse = { x: 0, y: 0, active: false };
const shift = { x: 0, y: 0 };

function resizeCanvas() {
    const sameWidth = width === window.innerWidth;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // На телефоне высота меняется при прокрутке, звёзды при этом не пересоздаём
    if (!sameWidth) initSpace();
    if (calmMotion) draw();
}

function initSpace() {
    stars = [];
    planets = [];

    const starCount = Math.floor(width / 4);
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: 0.3 + Math.random() * 1.2,
            twinkleSpeed: 0.005 + Math.random() * 0.01, 
            opacity: Math.random(),
            speedX: (Math.random() - 0.5) * 0.05,
            speedY: (Math.random() - 0.5) * 0.05
        });
    }

    planets = [
        {
            x: width * (width > 860 ? 0.45 : 0.12),
            y: height * (width > 860 ? 0.08 : 0.06),
            radius: 24,
            baseColor: '#8a5237',
            stripeColor: '#5c3521',
            glowColor: 'rgba(138, 82, 55, 0.3)',
            dx: -0.03, dy: 0.03,
            hasRings: false,
            rotation: -0.2
        },
        {
            x: width * 0.94,
            y: height * 0.62,
            radius: 15,
            baseColor: '#416653',
            stripeColor: '#273d32',
            glowColor: 'rgba(65, 102, 83, 0.5)',
            dx: 0.02, dy: 0.04,
            hasRings: false,
            rotation: 0.5
        }
    ];
}

function drawConstellation() {
    if (!mouse.active) return;
    const near = stars.filter(star => Math.hypot(star.sx - mouse.x, star.sy - mouse.y) < 150);
    ctx.lineWidth = 1;
    near.forEach((a, i) => near.slice(i + 1).forEach(b => {
        const distance = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (distance > 90) return;
        ctx.strokeStyle = `rgba(169, 196, 238, ${0.45 * (1 - distance / 90)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
    }));
}

function draw() {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#030308');
    gradient.addColorStop(0.5, '#060613');
    gradient.addColorStop(1, '#0a0a1a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    if (mouse.active) {
        shift.x += ((width / 2 - mouse.x) * 0.02 - shift.x) * 0.05;
        shift.y += ((height / 2 - mouse.y) * 0.02 - shift.y) * 0.05;
    }

    stars.forEach(star => {
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0) star.twinkleSpeed = -star.twinkleSpeed;
        
        star.x += star.speedX;
        star.y += star.speedY;

        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // Крупные звёзды ближе, поэтому сдвигаются сильнее
        star.sx = star.x + shift.x * star.size;
        star.sy = star.y + shift.y * star.size;

        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(Math.abs(star.opacity), 1)})`;
        ctx.beginPath();
        ctx.arc(star.sx, star.sy, star.size, 0, Math.PI * 2);
        ctx.fill();
    });

    drawConstellation();

    planets.forEach(planet => {
        planet.x += planet.dx;
        planet.y += planet.dy;

        if (planet.x - planet.radius < 0 || planet.x + planet.radius > width) planet.dx = -planet.dx;
        if (planet.y - planet.radius < 0 || planet.y + planet.radius > height) planet.dy = -planet.dy;

        ctx.save();

        const glow = ctx.createRadialGradient(planet.x, planet.y, planet.radius * 0.8, planet.x, planet.y, planet.radius * 1.8);
        glow.addColorStop(0, planet.glowColor);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(planet.x, planet.y, planet.radius * 1.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(planet.x, planet.y, planet.radius, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = planet.baseColor;
        ctx.fillRect(planet.x - planet.radius, planet.y - planet.radius, planet.radius * 2, planet.radius * 2);

        ctx.fillStyle = planet.stripeColor;
        ctx.save();
        ctx.translate(planet.x, planet.y);
        ctx.rotate(planet.rotation);
        
        const stripeWidths = [0.15, 0.1, 0.25, 0.08];
        const stripePositions = [-0.5, -0.2, 0.1, 0.4];
        
        stripePositions.forEach((pos, idx) => {
            ctx.fillRect(
                -planet.radius * 1.5, 
                planet.radius * pos, 
                planet.radius * 3, 
                planet.radius * stripeWidths[idx]
            );
        });
        ctx.restore();

        const shadowGrad = ctx.createRadialGradient(
            planet.x - planet.radius * 0.3, planet.y - planet.radius * 0.3, planet.radius * 0.2,
            planet.x, planet.y, planet.radius
        );
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        shadowGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.4)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0.95)');
        
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.arc(planet.x, planet.y, planet.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        if (planet.hasRings) {
            ctx.save();
            ctx.translate(planet.x, planet.y);
            ctx.rotate(planet.rotation + 0.2);
            ctx.scale(2.2, 0.4);
            
            ctx.strokeStyle = planet.ringColor;
            ctx.lineWidth = planet.radius * 0.2;
            ctx.beginPath();
            ctx.arc(0, 0, planet.radius * 1.1, 0, Math.PI * 2);
            ctx.stroke();
            
            ctx.restore();
        }
    });
}

function animate() {
    draw();
    requestAnimationFrame(animate);
}

window.addEventListener('resize', resizeCanvas);
if (!calmMotion) {
    window.addEventListener('pointermove', event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        mouse.active = true;
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { mouse.active = false; });
}
resizeCanvas();
if (!calmMotion) animate();

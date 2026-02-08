const canvas = document.getElementById('waterfallCanvas');
const ctx = canvas.getContext('2d');
const strawberry = document.getElementById('cursorStrawberry');
const sparkleContainer = document.getElementById('sparkle-container');
const bgMusic = document.getElementById('bgMusic');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

let mouseX = 0, mouseY = 0;
let strawberryX = 0, strawberryY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    const ox = (Math.random() - 0.5) * 20;
    const oy = (Math.random() - 0.5) * 20;
    sparkle.style.left = `${x + ox}px`;
    sparkle.style.top = `${y + oy}px`;
    sparkleContainer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
}

function followMouse() {
    const speed = 0.08;
    strawberryX += (mouseX - strawberryX) * speed;
    strawberryY += (mouseY - strawberryY) * speed;
    const tilt = (mouseX - strawberryX) * 0.2;
    strawberry.style.transform = `translate(${strawberryX}px, ${strawberryY}px) translate(-50%, -50%) rotate(${tilt}deg)`;
    requestAnimationFrame(followMouse);
}
followMouse();

const dripPath = document.getElementById('dripPath');
const dripShadow = document.getElementById('dripPathShadow');

function updateDrip() {
    const y = window.scrollY;
    const depth = 80 + (y * 0.4); 
    let d = `M0,0 L1440,0 L1440,80`;
    for (let i = 1440; i >= 0; i -= 120) {
        const wave = Math.sin(i + y * 0.005) * 15;
        d += ` Q${i - 60},${depth + wave + 40} ${i - 120},${depth + wave}`;
    }
    d += ` Z`;
    dripPath.setAttribute('d', d);
    dripShadow.setAttribute('d', d);
    dripShadow.style.transform = 'translateY(10px)';
}
window.addEventListener('scroll', updateDrip);
updateDrip();

let particles = [];
const colors = ['#FF85A2', '#B9E9FF', '#FFF9F0', '#6D4C41'];

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.size = Math.random() * 8 + 4;
        this.speed = Math.random() * 2 + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
        this.y += this.speed;
        if (this.y > canvas.height) this.reset();
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath(); 
        ctx.roundRect(this.x, this.y, this.size, this.size * 1.5, 4); 
        ctx.fill();
    }
}
for(let i=0; i<40; i++) particles.push(new Particle());

function animate() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();

const muteBtn = document.getElementById('muteBtn');

muteBtn.addEventListener('click', () => {
    if (bgMusic.muted) {
        bgMusic.muted = false;
        muteBtn.innerText = "🔊";
    } else {
        bgMusic.muted = true;
        muteBtn.innerText = "🔇";
    }
});

let sweetness = 0;
const sugarBtn = document.getElementById('sugarBtn');
const meterFill = document.getElementById('meterFill');
const liquid = document.getElementById('liquid');

sugarBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play().catch(error => console.log("Playback interaction required"));
        bgMusic.volume = 0.4; 
    }
    if (sweetness < 100) {
        sweetness += 20;
        meterFill.style.width = sweetness + '%';
        liquid.style.height = (15 + (sweetness * 0.7)) + '%';
        const m = document.createElement('div');
        m.style.cssText = `width:25px; height:20px; background:white; border-radius:6px; position:absolute; left:${Math.random()*60+20}%; bottom:${15+(sweetness*0.6)}%; border:2px solid #B9E9FF;`;
        document.getElementById('marshmallowContainer').appendChild(m);
        if (sweetness >= 100) {
            document.getElementById('sweetMessage').classList.add('visible');
            sugarBtn.style.display = 'none';
            document.getElementById('mug').classList.add('mug-glow');
        }
    }
});
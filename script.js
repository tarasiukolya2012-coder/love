const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let time = 0;

// формула сердца
function heart(t, scale = 1) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    return { x: x * scale, y: -y * scale };
}

// 🔥 точки для 3 линий сердца
const heartDots = [];
const lines = 3;
const dotsPerLine = 220;

for (let l = 0; l < lines; l++) {
    const arr = [];
    for (let i = 0; i < dotsPerLine; i++) {
        arr.push({
            t: (i / dotsPerLine) * Math.PI * 2,
            speed: 0.002 + Math.random() * 0.003
        });
    }
    heartDots.push(arr);
}

// внутренние частицы
const particles = [];
for (let i = 0; i < 100; i++) {
    particles.push({
        t: Math.random() * Math.PI * 2,
        speed: 0.002 + Math.random() * 0.004
    });
}

function draw() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // пульсация сердца
    const pulse = 1 + 0.05 * Math.sin(time * 3);
    const size = Math.min(canvas.width, canvas.height) / 28 * pulse;

    const scales = [1, 0.85, 0.7, 0.55];

    // 🔥 движение точек по контуру
    heartDots.forEach((line, index) => {
        line.forEach(dot => {
            dot.t += dot.speed;

            const p = heart(dot.t, size * scales[index]);

            const hue = (dot.t * 200 + time * 120 + index * 40) % 360;

            ctx.beginPath();
            ctx.arc(cx + p.x, cy + p.y, 1.6, 0, Math.PI * 2);
            ctx.fillStyle = `hsl(${hue},100%,70%)`;
            ctx.shadowColor = `hsl(${hue},100%,70%)`;
            ctx.shadowBlur = 15;
            ctx.fill();
        });
    });

    // внутренние бегущие частицы
    particles.forEach(pt => {
        pt.t += pt.speed;
        const p = heart(pt.t, size * 0.85);

        const hue = (pt.t * 200 + time * 150) % 360;

        ctx.beginPath();
        ctx.arc(cx + p.x, cy + p.y, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${hue},100%,80%)`;
        ctx.fill();
    });

    // 💖 текст внутри сердца
    ctx.save();

    const fontSize = Math.min(canvas.width / 20, 55);
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const yMove = Math.sin(time * 2) * 6;

    const grad = ctx.createLinearGradient(
        cx - 250,
        cy,
        cx + 250,
        cy
    );

    grad.addColorStop(0, "#ff99cc");
    grad.addColorStop(0.3, "#ff4d8d");
    grad.addColorStop(0.6, "#ff66ff");
    grad.addColorStop(1, "#ff3366");

    ctx.fillStyle = grad;
    ctx.shadowColor = "#ff4d8d";
    ctx.shadowBlur = 30;

    const scale = 1 + 0.03 * Math.sin(time * 3);
    ctx.setTransform(scale, 0, 0, scale, cx, cy + yMove);

    ctx.fillText("Will you be my girlfriend?", 0, 0);

    ctx.restore();

    time += 0.02;
    requestAnimationFrame(draw);
}

draw();
const music = document.getElementById("bg-music");

function startMusic() {
    music.volume = 0.3;
    music.play().catch(() => {});
}

document.addEventListener("click", startMusic, { once: true });
document.addEventListener("mousemove", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });
document.addEventListener("keydown", startMusic, { once: true });








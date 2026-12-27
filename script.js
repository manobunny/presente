// =====================================
// ELEMENTOS DOS ECRÃS
// =====================================
const envelope = document.getElementById("envelope");

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const screen4 = document.getElementById("screen4");
const screen5 = document.getElementById("screen5");

const letterStars = document.getElementById("letterStars");
const balloons = document.getElementById("balloons");
const nightStars = document.getElementById("nightStars");

const starCard = document.getElementById("starCard");
const starCardText = document.getElementById("starCardText");
const closeStarCard = document.getElementById("closeStarCard");

let isTransitioning = false;
let gardenStarted = false;

// =====================================
// TROCAR DE ECRÃ
// =====================================
function changeScreen(current, next, onAfterShow) {
    if (isTransitioning || current === next) return;
    isTransitioning = true;

    current.classList.remove("active");

    setTimeout(() => {
        next.scrollTop = 0;
        next.classList.add("active");
        isTransitioning = false;
        if (typeof onAfterShow === "function") {
            onAfterShow();
        }
    }, 550);
}

// =====================================
// ECRÃ 1: ABRIR ENVELOPE
// =====================================
let opened = false;

function openEnvelope() {
    if (opened) return;
    opened = true;
    envelope.classList.add("open");

    setTimeout(() => {
        changeScreen(screen1, screen2);
    }, 1450);
}

envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
    }
});

// =====================================
// ESTRELAS DECORATIVAS E BALÕES DA CARTA
// =====================================
function createDecorativeStars() {
    for (let i = 0; i < 35; i++) {
        const star = document.createElement("span");
        star.classList.add("sparkle");
        star.textContent = "✦";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.fontSize = (Math.random() * 12 + 7) + "px";
        star.style.animationDelay = (Math.random() * 3) + "s";
        letterStars.appendChild(star);
    }
}

function createBalloons() {
    const colors = ["#d98e9e", "#e9b7a6", "#f0d3c0", "#c99ab5", "#e7aeb0"];

    for (let i = 0; i < 12; i++) {
        const balloon = document.createElement("div");
        balloon.classList.add("balloon");
        balloon.style.left = Math.random() * 100 + "%";
        const color = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.background = color;
        balloon.style.color = color;
        balloon.style.animationDuration = (Math.random() * 10 + 12) + "s";
        balloon.style.animationDelay = (Math.random() * 12) + "s";
        balloons.appendChild(balloon);
    }
}

// =====================================
// ECRÃ 3: FRASES DAS ESTRELAS
// =====================================
const messages = [
    "Não sei bem o que colocar aqui",
    "se cuida, tá?",
    "estou feliz por você",
    "continua acreditando em si mesma",
    "mantenha o foco",
    "Seja gentil consigo mesma.",
    "você consegue",
    "Meu Deus só pensei em frase brega",
    "se diverte",
    "pensa positivo",
    "está quase chegando nas flores",
    "Você evoluiu muito como pessoa",
    "abre esse site quando ficar triste pra dar risada hahaha",
    "meu deus, é muita estrela e pouca criatividade ahahahha",
    "até que a lua é bonita",
    "tem lido algum livro?",
    "ainda gosta de vôlei?",
    "começou a academia? lembro de voce dizer que queria",
    "meu deus pra que isso tudo de estrela hahaha",
    "na proxima eu tento um presente melhor haha",
    "você ainda é poliglota? hahahhaha",
    "ainda gosta de praia?",
    "qual seu tipo de musica favorita hoje em dia?",
    "aproveita bastante",
    "é o seu momento",
    "você consegue",
    "vou mandar umas curiosidades nada a ver agora que vão ficar perdidas por ai hahaha",
    "agora eu toco violão e baixo, bem legal né?",
    "tô fazendo boxe atualmente, comecei a gostar desse estilo de luta",
    "estudar cansa, mas é necessario",
    "agua mole em pedra dura, tanto bate até que fura",
    "sua mãe tá bem?",
    "sempre sorria",
    "espero que goste",
    "rezo pela sua felicidade"
];

function createNightStars() {
    messages.forEach((msg) => {
        const star = document.createElement("span");
        star.classList.add("night-star");
        star.textContent = "✦";
        star.style.left = (Math.random() * 92 + 3) + "%";
        star.style.top = (Math.random() * 72 + 5) + "%";
        star.style.fontSize = (Math.random() * 11 + 11) + "px";
        star.style.animationDelay = (Math.random() * 3) + "s";

        star.addEventListener("click", (e) => {
            e.stopPropagation();
            document.querySelectorAll(".night-star.active").forEach((s) => s.classList.remove("active"));
            star.classList.add("active");
            starCardText.textContent = msg;
            starCard.classList.add("show");
        });

        nightStars.appendChild(star);
    });
}

closeStarCard.addEventListener("click", () => {
    starCard.classList.remove("show");
    document.querySelectorAll(".night-star.active").forEach((s) => s.classList.remove("active"));
});

// =====================================
// ECRÃ 3 -> ECRÃ 4 -> ECRÃ 5
// =====================================
const goSunrise = document.getElementById("goSunrise");
let sunriseStarted = false;

goSunrise.addEventListener("click", () => {
    if (sunriseStarted) return;
    sunriseStarted = true;
    starCard.classList.remove("show");

    changeScreen(screen3, screen4, () => {
        setTimeout(() => {
            changeScreen(screen4, screen5, () => {
                if (!gardenStarted) {
                    gardenStarted = true;
                    initGardenCanvas();
                }
            });
        }, 7800);
    });
});

// =====================================
// ECRÃ 5: JARDIM FLORIDO EM CANVAS
// =====================================
function initGardenCanvas() {
    const canvas = document.getElementById("gardenCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const t0 = performance.now();
    let w = 0;
    let h = 0;

    function frontHillY(nx) {
        return 0.64 - 0.11 * Math.sin(nx * Math.PI * 1.15 - 0.25) + 0.035 * Math.cos(nx * Math.PI * 2.4);
    }

    const flowers = [
        { type: "lavender",  x: 0.05, yOffset: 0.04, scale: 0.88, delay: 0.3 },
        { type: "cactus",    x: 0.13, yOffset: 0.10, scale: 0.90, delay: 0.6 },
        { type: "tulip",     x: 0.21, yOffset: 0.03, scale: 0.96, delay: 0.5 },
        { type: "rose",      x: 0.20, yOffset: 0.22, scale: 1.04, delay: 0.9 },
        { type: "sunflower", x: 0.32, yOffset: 0.07, scale: 0.96, delay: 0.8 },
        { type: "daisy",     x: 0.30, yOffset: 0.24, scale: 0.86, delay: 1.2 },
        { type: "spider",    x: 0.43, yOffset: 0.12, scale: 0.88, delay: 1.1 },
        { type: "lavender",  x: 0.52, yOffset: 0.04, scale: 0.80, delay: 1.3 },
        { type: "lotus",     x: 0.57, yOffset: 0.20, scale: 0.96, delay: 1.5 },
        { type: "lotus",     x: 0.70, yOffset: 0.24, scale: 1.02, delay: 1.7 },
        { type: "spider",    x: 0.79, yOffset: 0.12, scale: 0.90, delay: 1.9 },
        { type: "lily",      x: 0.87, yOffset: 0.10, scale: 0.92, delay: 2.1 },
        { type: "rose",      x: 0.88, yOffset: 0.24, scale: 1.02, delay: 2.3 },
        { type: "cactus",    x: 0.95, yOffset: 0.11, scale: 0.90, delay: 2.5 }
    ];

    const petals = Array.from({ length: 20 }, () => ({
        x: Math.random() * 1400,
        y: Math.random() * 600,
        r: 4 + Math.random() * 4.5,
        vx: -0.6 - Math.random() * 0.65,
        vy: 0.35 + Math.random() * 0.55,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.035,
        color: ["rgba(232,106,122,0.85)", "rgba(245,165,182,0.8)", "rgba(255,214,148,0.78)"][Math.floor(Math.random() * 3)]
    }));

    const motes = Array.from({ length: 32 }, () => ({
        x: Math.random(),
        y: 0.1 + Math.random() * 0.75,
        r: 1.5 + Math.random() * 3,
        speed: 0.8 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
    }));

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.clientWidth || window.innerWidth;
        h = canvas.clientHeight || window.innerHeight * 0.75;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawHills() {
        const g1 = ctx.createLinearGradient(0, h * 0.24, 0, h);
        g1.addColorStop(0, "#758b70");
        g1.addColorStop(1, "#38503e");
        ctx.fillStyle = g1;
        ctx.beginPath();
        ctx.moveTo(-40, h + 20);
        for (let i = 0; i <= 40; i++) {
            const nx = i / 40;
            const y = (0.50 - 0.13 * Math.sin(nx * Math.PI * 1.05 + 0.1)) * h;
            ctx.lineTo(nx * w, y);
        }
        ctx.lineTo(w + 40, h + 20);
        ctx.closePath();
        ctx.fill();

        const g2 = ctx.createLinearGradient(0, h * 0.42, 0, h);
        g2.addColorStop(0, "#55744e");
        g2.addColorStop(0.6, "#324c32");
        g2.addColorStop(1, "#18281c");
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.moveTo(-40, h + 20);
        for (let i = 0; i <= 40; i++) {
            const nx = i / 40;
            ctx.lineTo(nx * w, frontHillY(nx) * h);
        }
        ctx.lineTo(w + 40, h + 20);
        ctx.closePath();
        ctx.fill();
    }

    function drawPetal(angle, rx, ry, fill, stroke = "rgba(38,20,24,0.35)") {
        ctx.save();
        ctx.rotate(angle);
        const grad = ctx.createLinearGradient(0, 0, 0, -ry * 1.4);
        grad.addColorStop(0, "rgba(0,0,0,0.22)");
        grad.addColorStop(0.35, fill);
        grad.addColorStop(1, "rgba(255,250,235,0.45)");
        ctx.fillStyle = grad;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, -ry * 0.65, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    function drawFlower(f, t) {
        const growth = Math.min(1, Math.max(0, (t - f.delay) / 1.15));
        if (growth <= 0) return;

        const baseScale = f.scale * (w < 640 ? 0.62 : 0.92);
        const sway = Math.sin(t * 1.3 + f.x * 11) * 0.045;
        const bx = f.x * w;
        const groundY = Math.min(h * 0.98, (frontHillY(f.x) + f.yOffset) * h);
        const rawStemH = (f.type === "sunflower" ? 132 : f.type === "cactus" ? 88 : 108) * baseScale;

        const maxAllowedH = Math.max(40, groundY - 48 * baseScale);
        const stemH = Math.min(rawStemH, maxAllowedH);

        ctx.save();
        ctx.translate(bx, groundY);
        ctx.rotate(sway);
        ctx.scale(1, growth);

        if (f.type === "cactus") {
            const cGrad = ctx.createLinearGradient(-22 * baseScale, 0, 22 * baseScale, 0);
            cGrad.addColorStop(0, "#294837");
            cGrad.addColorStop(0.5, "#679673");
            cGrad.addColorStop(1, "#1c3326");
            ctx.fillStyle = cGrad;
            ctx.strokeStyle = "#192e22";
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.roundRect(-20 * baseScale, -stemH, 40 * baseScale, stemH + 32, 20 * baseScale);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.roundRect(14 * baseScale, -stemH * 0.62, 28 * baseScale, 18 * baseScale, 9 * baseScale);
            ctx.roundRect(28 * baseScale, -stemH * 0.9, 16 * baseScale, stemH * 0.34, 8 * baseScale);
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.translate(0, -stemH);
            for (let i = 0; i < 7; i++) {
                drawPetal((i * Math.PI * 2) / 7, 6 * baseScale, 15 * baseScale, "#f5a6ba");
            }
            ctx.fillStyle = "#ffd966";
            ctx.beginPath();
            ctx.arc(0, 0, 6 * baseScale, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            ctx.restore();
            return;
        }

        const sGrad = ctx.createLinearGradient(-6, 0, 6, 0);
        sGrad.addColorStop(0, "#274333");
        sGrad.addColorStop(0.5, "#5c8a66");
        sGrad.addColorStop(1, "#20362a");
        ctx.strokeStyle = sGrad;
        ctx.lineWidth = 5.5 * baseScale;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 32 * baseScale);
        ctx.quadraticCurveTo(9 * baseScale, -stemH * 0.5, 0, -stemH);
        ctx.stroke();

        ctx.save();
        ctx.translate(0, -stemH * 0.38);
        drawPetal(-0.9, 9 * baseScale, 22 * baseScale, "#4c7856");
        ctx.restore();

        ctx.save();
        ctx.translate(0, -stemH * 0.58);
        drawPetal(0.95, 9 * baseScale, 20 * baseScale, "#5e8f67");
        ctx.restore();

        ctx.translate(0, -stemH);

        if (f.type === "sunflower") {
            for (let i = 0; i < 18; i++) {
                drawPetal((i * Math.PI * 2) / 18, 8.5 * baseScale, 25 * baseScale, "#f5b324");
            }
            const cGrad = ctx.createRadialGradient(-4, -4, 2, 0, 0, 20 * baseScale);
            cGrad.addColorStop(0, "#8c5434");
            cGrad.addColorStop(1, "#351b0f");
            ctx.fillStyle = cGrad;
            ctx.beginPath();
            ctx.arc(0, 0, 19 * baseScale, 0, Math.PI * 2);
            ctx.fill();
        } else if (f.type === "rose") {
            for (let r = 3; r >= 1; r--) {
                const count = r * 4;
                for (let i = 0; i < count; i++) {
                    drawPetal((i * Math.PI * 2) / count + r * 0.35, (8 + r * 2) * baseScale, (14 + r * 4.5) * baseScale, r === 1 ? "#a31e31" : "#d63447");
                }
            }
        } else if (f.type === "tulip") {
            for (let i = -2; i <= 2; i++) {
                drawPetal(i * 0.26, 11 * baseScale, 25 * baseScale, "#ea7f96");
            }
        } else if (f.type === "lotus") {
            for (let i = -3; i <= 3; i++) {
                drawPetal(i * 0.32, 11 * baseScale, 24 * baseScale, i % 2 === 0 ? "#f5b5c4" : "#e58fa4");
            }
            ctx.fillStyle = "#ffd966";
            ctx.beginPath();
            ctx.arc(0, -4 * baseScale, 7.5 * baseScale, 0, Math.PI * 2);
            ctx.fill();
        } else if (f.type === "lavender") {
            for (let k = 0; k < 6; k++) {
                const py = -k * 10 * baseScale;
                ctx.save();
                ctx.translate(0, py);
                drawPetal(-0.55, 5.5 * baseScale, 11 * baseScale, "#8d6bc7");
                drawPetal(0.55, 5.5 * baseScale, 11 * baseScale, "#a988e0");
                ctx.restore();
            }
        } else if (f.type === "spider") {
            for (let i = 0; i < 14; i++) {
                ctx.save();
                ctx.rotate((i * Math.PI * 2) / 14);
                ctx.strokeStyle = "#e23a48";
                ctx.lineWidth = 3 * baseScale;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(8 * baseScale, -22 * baseScale, 25 * baseScale, -32 * baseScale);
                ctx.stroke();
                ctx.restore();
            }
            ctx.fillStyle = "#ff9aa2";
            ctx.beginPath();
            ctx.arc(0, 0, 5.5 * baseScale, 0, Math.PI * 2);
            ctx.fill();
        } else if (f.type === "lily") {
            for (let i = 0; i < 6; i++) {
                drawPetal((i * Math.PI * 2) / 6, 10 * baseScale, 28 * baseScale, "#f5e4cf");
            }
            ctx.fillStyle = "#e6a847";
            ctx.beginPath();
            ctx.arc(0, 0, 6.5 * baseScale, 0, Math.PI * 2);
            ctx.fill();
        } else {
            for (let i = 0; i < 10; i++) {
                drawPetal((i * Math.PI * 2) / 10, 6.5 * baseScale, 18 * baseScale, "#fff8eb");
            }
            ctx.fillStyle = "#f4be37";
            ctx.beginPath();
            ctx.arc(0, 0, 6.5 * baseScale, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    function frame(now) {
        const t = (now - t0) / 1000;
        ctx.clearRect(0, 0, w, h);

        drawHills();

        flowers.forEach((f) => drawFlower(f, t));

        const ray = ctx.createLinearGradient(w * 0.85, 0, w * 0.25, h);
        ray.addColorStop(0, "rgba(255, 238, 182, 0.2)");
        ray.addColorStop(1, "rgba(255, 238, 182, 0)");
        ctx.fillStyle = ray;
        ctx.fillRect(0, 0, w, h);

        motes.forEach((m) => {
            const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * m.speed + m.phase));
            const px = (m.x + Math.sin(t * 0.35 + m.phase) * 0.02) * w;
            const py = (m.y + Math.cos(t * 0.25 + m.phase) * 0.015) * h;
            ctx.fillStyle = `rgba(255, 240, 178, ${alpha})`;
            ctx.beginPath();
            ctx.arc(px, py, m.r, 0, Math.PI * 2);
            ctx.fill();
        });

        petals.forEach((p) => {
            p.x += p.vx + Math.sin(t * 1.7 + p.rot) * 0.4;
            p.y += p.vy;
            p.rot += p.vRot;
            if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w * 1.15; }
            if (p.x < -30) p.x = w + 20;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r * 0.65, p.r, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(frame);
}

// =====================================
// INICIAR
// =====================================
createDecorativeStars();
createBalloons();
createNightStars();

document.getElementById("goGarden").addEventListener("click", () => {
    starCard.classList.remove("show");
    changeScreen(screen2, screen3);
});
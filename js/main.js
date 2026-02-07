/* ═══════════════════════════════════
   MATRIX RAIN EFFECT
═══════════════════════════════════ */
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

let w, h, rows, columns, drops, grid, gridBrightness;
let frameCount = 0;
const speed = 5; // кожен N-й кадр — рух крапель (більше = повільніше)
const trailLength = 25; // довжина активного сліду
const fadedBrightness = 0.08; // яскравість старого сліду що залишився

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*(){}[]|;:<>,.?/~`';
const fontSize = 18;

function randomChar() {
    return chars[Math.floor(Math.random() * chars.length)];
}

function initMatrix() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    columns = Math.floor(w / fontSize);
    rows = Math.ceil(h / fontSize) + 1;
    drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -50));
    // Сітка символів — зберігає ВСЕ що було намальовано
    grid = Array.from({ length: columns }, () => Array(rows).fill(''));
    gridBrightness = Array.from({ length: columns }, () => Array(rows).fill(0));
}

function drawMatrix() {
    ctx.fillStyle = 'rgb(10, 10, 10)';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

    // Малюємо всю сітку
    for (let i = 0; i < columns; i++) {
        const x = i * fontSize;
        const headRow = drops[i];

        for (let j = 0; j < rows; j++) {
            if (!grid[i][j] || gridBrightness[i][j] < 0.01) continue;

            const y = j * fontSize;

            // Голова — яскрава біло-зелена
            if (j === headRow) {
                ctx.fillStyle = 'rgba(180, 255, 180, 0.95)';
            } else {
                ctx.fillStyle = `rgba(0, 255, 65, ${gridBrightness[i][j]})`;
            }
            ctx.fillText(grid[i][j], x, y);
        }
    }

    // Рух — тільки кожен N-й кадр
    if (frameCount % speed === 0) {
        for (let i = 0; i < columns; i++) {
            drops[i]++;
            const row = drops[i];

            // Записуємо новий символ у сітку
            if (row >= 0 && row < rows) {
                grid[i][row] = randomChar();
                gridBrightness[i][row] = 0.8;
            }

            // Оновлюємо яскравість: активний слід + старий залишок
            for (let j = 0; j < rows; j++) {
                if (!grid[i][j]) continue;
                const dist = row - j;
                if (dist >= 0 && dist < trailLength) {
                    // Активний слід — плавне затухання від голови
                    gridBrightness[i][j] = Math.max(fadedBrightness, 0.8 - (dist / trailLength) * 0.75);
                } else if (dist === trailLength) {
                    // Щойно вийшов зі сліду — стає тьмяним залишком
                    gridBrightness[i][j] = fadedBrightness;
                }
                // Все інше — залишається як є (старий слід тримає свою яскравість)
            }

            // Респаун — НЕ очищуємо сітку, нова крапля перезапише старі символи
            if (row * fontSize > h && Math.random() > 0.985) {
                drops[i] = 0;
            }
        }
    }

    frameCount++;
}

initMatrix();
window.addEventListener('resize', initMatrix);

function animate() {
    drawMatrix();
    requestAnimationFrame(animate);
}
animate();

/* ═══════════════════════════════════
   FLOATING PARTICLES
═══════════════════════════════════ */
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 16) + 's';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
    particlesContainer.appendChild(p);
}

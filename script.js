// ===== PICTURES AT CAPTION =====
const captions = ["", " ", "", "", " ", "", " ", "","","","",""];
const photos = captions.map((c, i) => ({ src: `photos/pic${i + 1}.jpg`, caption: c }));

// ===== SULAT =====
const message = [
    "Happy New Year, Dinosaur!",
    "Sana mapuno ang 2027 mo ng happiness, peace, and beautiful moments, just like you. yieeeee",
    "May this new year bring you more blessings and good health, pati na rin kina nanay at tatay.",
    "Always remember to enjoy lang, kahit ano pa ang lumabas na grades sa portal HAHAHAHAHAHA.",
    "yun lang, happy new year ulit, penge pa-new year."
];

const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const go = id => document.querySelectorAll(".scene").forEach(s => s.classList.toggle("on", s.id === id));

// FIREWORKS
const cv = $("fx"), ctx = cv.getContext("2d");
let sparks = [], party = null;
function resize() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", resize);
resize();

function burst(x = Math.random() * cv.width, y = Math.random() * cv.height * .5) {
    const color = ["#ffd77a", "#fff", "#ff8fb3", "#9bd8ff"][Math.random() * 4 | 0];
    for (let i = 0; i < 60; i++) {
        const a = Math.random() * 6.28, v = Math.random() * 4 + 1;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color });
    }
}

// mga tuldok na bumubuo ng salita
function words(text) {
    const off = document.createElement("canvas");
    off.width = cv.width; off.height = cv.height;
    const o = off.getContext("2d");
    o.font = "bold 100px Arial";
    o.font = `bold ${Math.min(150, 90 * cv.width / o.measureText(text).width)}px Arial`;
    o.textAlign = "center";
    o.fillText(text, off.width / 2, off.height * .4);
    const data = o.getImageData(0, 0, off.width, off.height).data, dots = [];
    for (let y = 0; y < off.height; y += 5)
        for (let x = 0; x < off.width; x += 5)
            if (data[(y * off.width + x) * 4 + 3] > 128)
                dots.push({ x: Math.random() * cv.width, y: cv.height, tx: x, ty: y });
    return dots;
}
let name = [];

function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    sparks = sparks.filter(s => s.life > 0);
    for (const s of sparks) {
        s.x += s.vx; s.y += s.vy; s.vy += .04; s.life -= .014;
        ctx.globalAlpha = Math.max(s.life, 0);
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, 3, 3);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffe29a";
    for (const d of name) {
        d.x += (d.tx - d.x) * .06; d.y += (d.ty - d.y) * .06;
        ctx.fillRect(d.x + Math.random(), d.y + Math.random(), 3, 3);
    }
    requestAnimationFrame(draw);
}
draw();

// FLOW
$("no").onclick = () => $("popup").hidden = false;
$("back").onclick = () => $("popup").hidden = true;

$("yes").onclick = () => $("confirm").hidden = false;
$("wait").onclick = () => $("confirm").hidden = true;

$("sure").onclick = async () => {
    $("confirm").hidden = true;
    $("music").play().catch(() => {});
    go("s-count");
    for (const n of [3, 2, 1]) {
        const c = $("count");
        c.textContent = n;
        c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop");
        await wait(1000);
    }
    go("");
    party = setInterval(() => { burst(); burst(); }, 500);
    name = words("ASHLEY");
    await wait(3200);
    name = words("2027");
    await wait(3000);
    name = [];
    go("s-boom");
};

$("to-letter").onclick = async () => {
    clearInterval(party);
    go("s-letter");
    await wait(700);
    for (const line of message) {
        const p = document.createElement("p");
        $("letter").appendChild(p);
        for (const ch of line) {
            p.textContent += ch;
            $("s-letter").scrollTop = $("s-letter").scrollHeight;
            await wait(28);
        }
    }
    $("to-album").hidden = false;
    $("s-letter").scrollTop = $("s-letter").scrollHeight;
};

// STACK NG PICTURES
const deck = $("deck");
let cards = photos.map(p => {
    const d = document.createElement("div");
    d.className = "card";
    d.innerHTML = `<img src="${p.src}" alt=""><span></span>`;
    d.querySelector("span").textContent = p.caption;
    deck.appendChild(d);
    const w = document.createElement("img");
    w.src = p.src; w.alt = p.caption;
    w.style.animationDelay = $("wall").children.length * .15 + "s";
    $("wall").appendChild(w);
    return d;
});

function stack() {
    cards.forEach((c, i) => {
        c.style.zIndex = cards.length - i;
        c.style.opacity = i > 3 ? 0 : 1;
        c.style.transform = i ? `rotate(${i % 2 ? i * 3 : -i * 3}deg)` : "none";
    });
}
stack();

let startX = 0, busy = false;
deck.onpointerdown = e => startX = e.clientX;
deck.onpointerup = async e => {
    if (busy) return;
    busy = true;
    const dir = e.clientX - startX < -20 ? -1 : 1;
    cards[0].style.transform = `translateX(${dir * 115}%) rotate(${dir * 20}deg)`;
    await wait(350);
    cards.push(cards.shift());
    stack();
    busy = false;
};

$("to-album").onclick = () => go("s-album");
$("to-end").onclick = () => {
    go("s-end");
    for (let i = 0; i < 8; i++) setTimeout(burst, i * 300);
};
$("again").onclick = () => location.reload();

// ===== PICTURES AT CAPTION =====
const captions = ["", " ", "", "", " ", "", " ", "","","","",""];
const photos = captions.map((c, i) => ({ src: `photos/pic${i + 1}.jpg`, caption: c }));

// ===== SULAT =====
const message = [
    "Happy New Year, Dinosaur! 🦖❤️",

    "I just want to say thank you for being part of my year. Hindi mo man napapansin, pero you've made a lot of my days better and given me more reasons to smile. I'm really thankful sa lahat ng conversations natin, every laugh, and even sa mga simpleng moments na naging memorable para sa akin. I appreciate every moment na nakasama kita, kahit sa simpleng usapan lang.",

    "As the new year begins, I wish you happiness, good health, and more blessings. Sana laging healthy sina Nanay at Tatay, and I also wish na maging successful ka sa lahat ng ginagawa mo. Sana matupad mo lahat ng goals and dreams mo, and I hope this year gives you more chances to do the things that make you happy. Whatever problems or challenges na dumating sa'yo, sana kayanin mo lahat. And if ever nahihirapan ka sa mga subjects natin or may lessons kang hindi maintindihan, nandito lang ako para tulungan at turuan ka. Don't hesitate to ask me whenever you need help. Tutulungan kita sa abot ng makakaya ko. HAHAHAHA.",

    "Whatever happens, I'm really glad na nakilala kita. Alam mo naman na masungit ako, hehehe, and hindi rin ako masyadong magaling mag-express ng feelings or appreciation. Pero I hope you know na I genuinely appreciate you and I'm happy na naging part ka ng year ko. Sana kahit papaano, naging good part din ako ng taon mo.",

    "And about all those compliments na sinasabi ko sa'yo, like \"maganda ka\" and \"cute ka,\" I hope you know na totoo lahat ng 'yon. Baka akala mo inaasar lang kita or joke lang lahat, pero hindi talaga. I mean every compliment I give you. Hindi ako basta-basta nagsasabi ng gano'n kung hindi ko naman talaga iniisip.",
    "Thank you ulit for being part of my year. I hope marami pa tayong maging memories, random conversations, and tawanan this coming year. Sana maging maganda ang takbo ng taon mo and always remember na you deserve good things too.",

    "Yun lang naman. Happy New Year ulit sa'yo, Dinosaur! Always take care! ❤️"
];

const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const go = id => document.querySelectorAll(".scene").forEach(s => s.classList.toggle("on", s.id === id));

// SCROLL BAR SA GILID
const box = document.querySelector(".paper");
const slider = document.createElement("input");
slider.type = "range";
slider.id = "scroller";
slider.setAttribute("aria-label", "I-scroll ang sulat");
slider.value = 0;
slider.hidden = true;
document.body.appendChild(slider);

function sync() {
    slider.max = Math.max(box.scrollHeight - box.clientHeight, 0);
    slider.value = box.scrollTop;
    // itabi ang scroll bar sa papel
    const r = box.getBoundingClientRect();
    slider.style.top = r.top + "px";
    slider.style.height = r.height + "px";
    slider.style.left = r.right + 2 + "px";
}
slider.oninput = () => box.scrollTop = slider.value;
box.addEventListener("scroll", sync);
addEventListener("resize", sync);

// sumusunod lang pababa kung nasa dulo ka
const atBottom = () => box.scrollHeight - box.scrollTop - box.clientHeight < 40;
function follow(yes) {
    if (yes) box.scrollTop = box.scrollHeight;
    sync();
}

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

// KANTA SA SIMULA HANGGANG SULAT
// bawal ang autoplay sa phone, kaya sa unang tap ito magsisimula kung na-block
$("music").play().catch(() => {
    document.addEventListener("click", () => $("music").play().catch(() => {}), { once: true });
});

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
    slider.hidden = false;
    await wait(700);
    for (const line of message) {
        const p = document.createElement("p");
        let stick = atBottom();
        $("letter").appendChild(p);
        follow(stick);
        for (const ch of line) {
            stick = atBottom();
            p.textContent += ch;
            follow(stick);
            await wait(28);
        }
    }
    const stick = atBottom();
    $("to-album").hidden = false;
    follow(stick);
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

// KANTA PARA SA PICTURES (palitan ang pangalan ng file kung iba)
const song2 = new Audio("lany.mp3");
song2.loop = true;
song2.preload = "auto";

$("to-album").onclick = () => {
    slider.hidden = true;
    $("music").pause();
    song2.play().catch(() => {});
    go("s-album");
};
$("to-end").onclick = () => {
    go("s-end");
    for (let i = 0; i < 8; i++) setTimeout(burst, i * 300);
};
$("again").onclick = () => location.reload();
// ==================== WRAPPED STORY ENGINE ====================
const SLIDE_DURATION = 7000;
const slides = Array.from(document.querySelectorAll(".slide"));
const storyFrame = document.getElementById("story-frame");
const progressTrack = document.getElementById("progress-track");
const pauseBtn = document.getElementById("pause-btn");
const pauseIcon = document.getElementById("pause-icon");
const audioBtn = document.getElementById("audio-btn");
const audioIcon = document.getElementById("audio-icon");

let currentIndex = 0;
let isPaused = false;
let elapsed = 0;
let lastTick = performance.now();
let audioCtx = null;
let audioInterval = null;
let audioOn = false;

const fills = slides.map(() => {
  const seg = document.createElement("div");
  seg.className = "progress-seg";
  const fill = document.createElement("div");
  fill.className = "progress-fill";
  seg.appendChild(fill);
  progressTrack.appendChild(seg);
  return fill;
});

function animateCounters(slide) {
  slide.querySelectorAll(".counter").forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const start = performance.now();
    const duration = 900;
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const val = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = val.toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function goToSlide(index) {
  currentIndex = (index + slides.length) % slides.length;
  elapsed = 0;
  slides.forEach((s, i) => {
    s.classList.toggle("active", i === currentIndex);
    fills[i].style.width = i < currentIndex ? "100%" : "0%";
  });
  storyFrame.dataset.theme = slides[currentIndex].dataset.theme || "cover";
  animateCounters(slides[currentIndex]);
}

function nextSlide() {
  if (currentIndex < slides.length - 1) goToSlide(currentIndex + 1);
  else {
    isPaused = true;
    pauseIcon.textContent = "▶";
  }
}

function prevSlide() {
  goToSlide(Math.max(0, currentIndex - 1));
}

function togglePause() {
  isPaused = !isPaused;
  pauseIcon.textContent = isPaused ? "▶" : "⏸";
  lastTick = performance.now();
}

function tick(now) {
  const dt = now - lastTick;
  lastTick = now;
  if (!isPaused && currentIndex < slides.length - 1) {
    elapsed += dt;
    const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
    fills[currentIndex].style.width = `${pct}%`;
    if (elapsed >= SLIDE_DURATION) nextSlide();
  }
  requestAnimationFrame(tick);
}

document
  .getElementById("start-btn")
  .addEventListener("click", () => goToSlide(1));
document.getElementById("tap-left").addEventListener("click", prevSlide);
document.getElementById("tap-right").addEventListener("click", nextSlide);
document.getElementById("prev-btn").addEventListener("click", prevSlide);
document.getElementById("next-btn").addEventListener("click", nextSlide);
document.getElementById("replay-btn").addEventListener("click", () => {
  isPaused = false;
  pauseIcon.textContent = "⏸";
  goToSlide(0);
});
pauseBtn.addEventListener("click", togglePause);
document
  .getElementById("copy-link-btn")
  .addEventListener("click", () => copyShareLink(window.location.href));

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
  if (e.code === "Space") {
    e.preventDefault();
    togglePause();
  }
});

// Touch Swipe
let touchStartX = 0;
storyFrame.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true },
);
storyFrame.addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (dx < -45) nextSlide();
    if (dx > 45) prevSlide();
  },
  { passive: true },
);

function playPulse() {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(110, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(48, audioCtx.currentTime + 0.14);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.19);
}

audioBtn.addEventListener("click", () => {
  audioOn = !audioOn;
  audioIcon.textContent = audioOn ? "🔊" : "🔇";
  if (audioOn) {
    if (!audioCtx)
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    playPulse();
    audioInterval = setInterval(playPulse, 620);
  } else if (audioInterval) {
    clearInterval(audioInterval);
  }
});

const correspondents = {
  blumentritt: {
    name: "Ferdinand Blumentritt",
    role: "Austrian ethnologist & lifelong best friend",
    note: "Exchanged hundreds of scholarly letters correcting colonial distortions about Philippine history and culture.",
  },
  delpilar: {
    name: "Marcelo H. del Pilar",
    role: "Editor of La Solidaridad & key ally",
    note: "Debated strategy and leadership within the Propaganda Movement while aligning reform efforts across Europe.",
  },
  paciano: {
    name: "Paciano Rizal",
    role: "Older brother, mentor & financial anchor",
    note: "Sent critical updates from Calamba and sacrificed to sustain José's studies and writings abroad.",
  },
  jaena: {
    name: "Graciano López Jaena",
    role: "Orator & founder of La Solidaridad",
    note: "Used fiery speeches and journalism to amplify Filipino grievances directly to Spanish lawmakers.",
  },
};

document.querySelectorAll(".net-node").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".net-node")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const data = correspondents[btn.dataset.person];
    document.getElementById("net-name").textContent = data.name;
    document.getElementById("net-role").textContent = data.role;
    document.getElementById("net-note").textContent = data.note;
  });
});

document.querySelectorAll(".release-item").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".release-item")
      .forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
    document.getElementById("release-fact").textContent = item.dataset.fact;
  });
});

// ==================== SCROLLABLE SUMMARY + PER-CARD PNG EXPORTS ====================
const summaryCardsData = [
  {
    id: "polyglot",
    tag: "LANGUAGE & MIND",
    title: "Polyglot Era",
    stat: "22+",
    accent: "#1DB954",
    body: "Studied 22+ languages and dialects by memorizing 5 root words every night. Included Tagalog, Spanish, English, French, German, Latin, Greek, Hebrew, Japanese, Italian, Arabic, and Catalan.",
  },
  {
    id: "travel",
    tag: "GLOBAL FOOTPRINT",
    title: "Miles Traveled",
    stat: "40,000 km+",
    accent: "#FF7A00",
    body: "Key stops across Asia, Europe, and America on a student budget: Calamba (Home) → Madrid (Medicine & Arts) → Paris (Ophthalmology) → Berlin (Noli Me Tángere) → Ghent (El Filibusterismo) → Dapitan (Exile & Science).",
  },
  {
    id: "budget",
    tag: "REAL STRUGGLES",
    title: "The Madrid Budget",
    stat: "45% / 30%",
    accent: "#FF2E93",
    body: "During the Hacienda de Calamba crisis, allowance delays forced strict choices: Room & Basic Meals (45%), Books & Tuition (30%), Printing & Pamphlets (15%), Lottery & Leisure (10%).",
  },
  {
    id: "network",
    tag: "19TH-CENTURY INTERNET",
    title: "Letter Network",
    stat: "4 Key Allies",
    accent: "#0ea5e9",
    body: "Ferdinand Blumentritt (scholarly letters), Marcelo H. del Pilar (La Solidaridad editor), Paciano Rizal (older brother & financial anchor), and Graciano López Jaena (orator & founder of La Solidaridad).",
  },
  {
    id: "releases",
    tag: "TOP OUTPUTS",
    title: "4 Defining Releases",
    stat: "1887–1891",
    accent: "#C4F000",
    body: "01 Noli Me Tángere (1887, Berlin) • 02 El Filibusterismo (1891, Ghent) • 03 Sucesos de las Islas Filipinas annotated (1890) • 04 To the Young Women of Malolos (1889).",
  },
  {
    id: "dapitan",
    tag: "EXILE & SERVICE",
    title: "The Dapitan Era",
    stat: "1892–1896",
    accent: "#1DB954",
    body: "After founding La Liga Filipina (1892), Rizal spent four years exiled in Dapitan, turning it into medical practice, a community school, scientific research, waterworks, and debates with Fr. Pastells.",
  },
  {
    id: "homeschool",
    tag: "EARLY EDUCATION · CALAMBA",
    title: "Homeschooled Era",
    stat: "Age 3",
    accent: "#0ea5e9",
    body: "Taught the alphabet at age 3 by his mother, Doña Teodora Alonso, and could read and write by age 5. Private tutors followed at home: Maestro Celestino, Maestro Lucas Padua, and Leon Monroy (Latin & Spanish).",
  },
  {
    id: "funfacts",
    tag: "BEYOND THE MONUMENT",
    title: "Real-Life Fun Facts",
    stat: "5'3\" Tall",
    accent: "#FF2E93",
    body: "Breakfast favorite: hot chocolate, rice, and tuyo. Favorite fruits: mangoes and lanzones. Won ₱6,200 in the 1892 lottery, had a dog named Usman, drew early comic-style sketches, and has 3 species named after him (Draco rizali, Apogonia rizali, Rhacophorus rizali).",
  },
];

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, y);
      line = words[n] + " ";
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, y);
}

function exportTopicCardPNG(card) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  ctx.fillStyle = "#09090B";
  ctx.fillRect(0, 0, 1080, 1350);

  const g1 = ctx.createRadialGradient(860, 260, 30, 860, 260, 580);
  g1.addColorStop(0, card.accent + "40");
  g1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 1080, 1350);

  const g2 = ctx.createRadialGradient(180, 1100, 40, 180, 1100, 500);
  g2.addColorStop(0, card.accent + "20");
  g2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.fillStyle = "rgba(255,255,255,0.035)";
  for (let x = 60; x < 1080; x += 48) {
    for (let y = 60; y < 1350; y += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  roundRect(44, 44, 992, 1262, 48);
  ctx.fillStyle = "rgba(255,255,255,0.025)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.stroke();

  roundRect(96, 108, 350, 52, 26);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fill();
  ctx.strokeStyle = card.accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = card.accent;
  ctx.beginPath();
  ctx.arc(128, 134, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText("RIZAL WRAPPED · 2026", 150, 142);

  ctx.font = "700 20px Inter, sans-serif";
  const tagText = String(card.tag || "").toUpperCase();
  const tagW = ctx.measureText(tagText).width + 44;
  roundRect(984 - tagW, 111, tagW, 46, 23);
  ctx.fillStyle = card.accent + "22";
  ctx.fill();
  ctx.strokeStyle = card.accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = card.accent;
  ctx.textAlign = "center";
  ctx.fillText(tagText, 984 - tagW / 2, 141);
  ctx.textAlign = "left";

  ctx.fillStyle = "rgba(255,255,255,0.58)";
  ctx.font = "600 26px Inter, sans-serif";
  ctx.fillText("HISTORICAL SNAPSHOT", 96, 268);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 72px 'DM Sans', sans-serif";
  const titleWords = String(card.title).split(" ");
  let tLine = "";
  let tY = 352;
  titleWords.forEach((w) => {
    const test = tLine + w + " ";
    if (ctx.measureText(test).width > 888) {
      ctx.fillText(tLine.trim(), 96, tY);
      tLine = w + " ";
      tY += 80;
    } else {
      tLine = test;
    }
  });
  ctx.fillText(tLine.trim(), 96, tY);

  const statBoxY = tY + 48;
  roundRect(96, statBoxY, 888, 168, 30);
  ctx.fillStyle = card.accent + "18";
  ctx.fill();
  ctx.strokeStyle = card.accent + "66";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = card.accent;
  ctx.font = "900 84px 'DM Sans', sans-serif";
  ctx.fillText(card.stat, 140, statBoxY + 114);

  const bodyBoxY = statBoxY + 200;
  const bodyBoxH = Math.max(260, 1140 - bodyBoxY);
  roundRect(96, bodyBoxY, 888, bodyBoxH, 32);
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "rgba(248, 250, 252, 0.92)";
  ctx.font = "500 36px Inter, sans-serif";
  wrapText(ctx, card.body, 140, bodyBoxY + 80, 800, 56);

  // Footer
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "600 24px Inter, sans-serif";
  ctx.fillText("RZL110 · Mapúa University · José Rizal (1861–1896)", 96, 1236);

  const link = document.createElement("a");
  link.download = `rizal-wrapped-${card.id}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast(`Downloaded ${card.title} PNG!`);
}

const summaryListEl = document.getElementById("summary-scroll-list");
summaryCardsData.forEach((card) => {
  const item = document.createElement("div");
  item.className = "summary-card-item";
  item.innerHTML = `
    <h4>${card.title} · <span style="color:${card.accent}">${card.stat}</span></h4>
    <p>${card.body}</p>
    <button class="mini-dl-btn" type="button">Download PNG</button>
  `;
  item
    .querySelector(".mini-dl-btn")
    .addEventListener("click", () => exportTopicCardPNG(card));
  summaryListEl.appendChild(item);
});

goToSlide(0);
requestAnimationFrame(tick);

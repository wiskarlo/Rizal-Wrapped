// ==================== 10-QUESTION HISTORICAL QUIZ ====================
const quizQuestions = [
  {
    q: "On what date was José Rizal born in Calamba, Laguna?",
    opts: [
      "June 19, 1861",
      "December 30, 1861",
      "June 12, 1861",
      "May 3, 1861",
    ],
    ans: 0,
    exp: "José Protasio Rizal Mercado y Alonso Realonda was born on June 19, 1861 in Calamba, Laguna.",
  },
  {
    q: "Which steamship did Rizal board from Manila to Singapore on May 3, 1882?",
    opts: ["SS Djemnah", "SS Salvadora", "SS Talim", "SS España"],
    ans: 1,
    exp: "He boarded the steamship Salvadora bound for Singapore, then transferred to the French ship Djemnah to Europe.",
  },
  {
    q: "Which two degrees did Rizal earn at the Universidad Central de Madrid?",
    opts: [
      "Law and Engineering",
      "Medicine and Philosophy & Letters",
      "Theology and Education",
      "Architecture and Fine Arts",
    ],
    ans: 1,
    exp: "He received his Licentiate in Medicine on June 21, 1884 and Licentiate in Philosophy and Letters (sobresaliente) on June 19, 1885.",
  },
  {
    q: "In which city was Rizal's first novel, Noli Me Tángere, published in 1887?",
    opts: ["Madrid", "Paris", "Berlin", "Ghent"],
    ans: 2,
    exp: "Noli Me Tángere was published in Berlin in 1887.",
  },
  {
    q: "Which 1609 chronicle did Rizal annotate and publish in 1890 to highlight pre-colonial Philippine history?",
    opts: [
      "Historia de las Islas",
      "Sucesos de las Islas Filipinas",
      "La Solidaridad",
      "El consejo de los Dioses",
    ],
    ans: 1,
    exp: "Rizal annotated Antonio de Morga's 1609 Sucesos de las Islas Filipinas to challenge colonial distortions of Filipino history.",
  },
  {
    q: "In which Belgian city was El Filibusterismo published in 1891?",
    opts: ["Brussels", "Antwerp", "Ghent", "Bruges"],
    ans: 2,
    exp: "El Filibusterismo (The Reign of Greed) was published in Ghent, Belgium in 1891.",
  },
  {
    q: "Which nonviolent reform society did Rizal found upon returning to Manila in 1892?",
    opts: [
      "Katipunan",
      "La Liga Filipina",
      "Circulo Hispano-Filipino",
      "Indios Bravos",
    ],
    ans: 1,
    exp: "Rizal founded La Liga Filipina in 1892 before being deported to Dapitan.",
  },
  {
    q: "Where was Rizal exiled for four years from 1892 to 1896?",
    opts: ["Fort Santiago", "Biñan", "Dapitan", "Hong Kong"],
    ans: 2,
    exp: "Governor-General Despujol ordered Rizal's deportation to Dapitan in northwest Mindanao.",
  },
  {
    q: "What was Rizal's primary political program under Spanish rule?",
    opts: [
      "Immediate armed revolution",
      "Peaceful reforms, Cortes representation, and legal equality",
      "Annexation by the United States",
      "Total isolation from Spain",
    ],
    ans: 1,
    exp: "Rizal advocated peaceful political reform, including Philippine representation in the Spanish Cortes and legal equality between Filipinos and Spaniards.",
  },
  {
    q: "On what date and at what age was José Rizal executed at Bagumbayan?",
    opts: [
      "December 30, 1896 (aged 35)",
      "June 19, 1896 (aged 35)",
      "December 30, 1898 (aged 37)",
      "August 26, 1896 (aged 34)",
    ],
    ans: 0,
    exp: "Rizal was executed by firing squad at Bagumbayan, Manila on December 30, 1896 at the age of 35.",
  },
];

let activeQuizQuestions = [];
let qIdx = 0;
let quizScore = 0;
let qAnswered = false;

const qStartScreen = document.getElementById("quiz-start-screen");
const qActiveWrap = document.getElementById("quiz-active-wrap");
const qProgressPill = document.getElementById("quiz-progress-pill");
const qBarFill = document.getElementById("quiz-bar-fill");
const qTitle = document.getElementById("quiz-q-title");
const qOptList = document.getElementById("quiz-opt-list");
const qFeedback = document.getElementById("quiz-feedback");
const qNextBtn = document.getElementById("quiz-next-btn");
const qBody = document.getElementById("quiz-body");
const qSummary = document.getElementById("quiz-summary");

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  activeQuizQuestions = shuffleArray(quizQuestions).map((item) => {
    const correctText = item.opts[item.ans];
    const shuffledOpts = shuffleArray(item.opts);
    return {
      ...item,
      opts: shuffledOpts,
      ans: shuffledOpts.indexOf(correctText),
    };
  });
  qIdx = 0;
  quizScore = 0;
  renderQuestion();
}

document.getElementById("quiz-start-btn").addEventListener("click", () => {
  qStartScreen.classList.add("hidden");
  qActiveWrap.classList.remove("hidden");
  startQuiz();
});

function launchConfetti() {
  const c = document.getElementById("confetti-canvas");
  const ctx = c.getContext("2d");
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  const colors = [
    "#C4F000",
    "#1DB954",
    "#FF2E93",
    "#7C3AED",
    "#FF7A00",
    "#FFFFFF",
  ];
  const pieces = Array.from({ length: 90 }, () => ({
    x: c.width / 2,
    y: c.height / 2,
    vx: (Math.random() - 0.5) * 14,
    vy: (Math.random() - 0.8) * 14,
    size: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 90,
  }));
  function frame() {
    ctx.clearRect(0, 0, c.width, c.height);
    let alive = false;
    pieces.forEach((p) => {
      if (p.life-- > 0) {
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    });
    if (alive) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function renderQuestion() {
  qAnswered = false;
  qFeedback.classList.add("hidden");
  qNextBtn.classList.add("hidden");
  if (qIdx >= activeQuizQuestions.length) {
    qBody.classList.add("hidden");
    qSummary.classList.remove("hidden");
    document.getElementById("final-score-text").textContent =
      `${quizScore} / ${activeQuizQuestions.length}`;
    const msg =
      quizScore >= 9
        ? "Outstanding! You know Rizal beyond the textbook monument."
        : quizScore >= 7
          ? "Solid grasp of Rizal's real life, works, and reform program."
          : "Good start! Revisit the Wrapped Story or Archive page and try again.";
    document.getElementById("final-score-msg").textContent = msg;
    launchConfetti();
    return;
  }
  qBody.classList.remove("hidden");
  qSummary.classList.add("hidden");
  const item = activeQuizQuestions[qIdx];
  qProgressPill.textContent = `Question ${qIdx + 1} of ${activeQuizQuestions.length}`;
  qBarFill.style.width = `${((qIdx + 1) / activeQuizQuestions.length) * 100}%`;
  qTitle.textContent = item.q;
  qOptList.innerHTML = "";
  item.opts.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => {
      if (qAnswered) return;
      qAnswered = true;
      const all = qOptList.querySelectorAll(".quiz-opt-btn");
      all.forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.ans) b.classList.add("correct");
        else if (idx === i) b.classList.add("wrong");
      });
      if (i === item.ans) quizScore++;
      qFeedback.textContent = `${i === item.ans ? "Correct! " : "Not quite. "}${item.exp}`;
      qFeedback.classList.remove("hidden");
      qNextBtn.classList.remove("hidden");
      qNextBtn.textContent =
        qIdx === activeQuizQuestions.length - 1
          ? "View Final Score"
          : "Next Question";
    });
    qOptList.appendChild(btn);
  });
}

qNextBtn.addEventListener("click", () => {
  qIdx++;
  renderQuestion();
});

document.getElementById("restart-quiz-btn").addEventListener("click", () => {
  startQuiz();
});

document.getElementById("copy-quiz-link").addEventListener("click", () => {
  const url = new URL(window.location.href);
  url.searchParams.set("score", quizScore);
  copyShareLink(url.toString());
});

document.getElementById("download-quiz-png").addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  const tier =
    quizScore >= 9
      ? {
          label: "HISTORIAN TIER",
          accent: "#C4F000",
          glow: "rgba(196, 240, 0, 0.22)",
          note: "You know José Rizal beyond the textbook monument—his travels, works, and reform program.",
        }
      : quizScore >= 7
        ? {
            label: "SCHOLAR TIER",
            accent: "#1DB954",
            glow: "rgba(29, 185, 84, 0.22)",
            note: "Solid grasp of Rizal's real life, novels, and peaceful reform advocacy.",
          }
        : {
            label: "EXPLORER TIER",
            accent: "#FF7A00",
            glow: "rgba(255, 122, 0, 0.22)",
            note: "Good start! Revisit the Wrapped Story and Archive cards to level up your score.",
          };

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

  const g1 = ctx.createRadialGradient(820, 260, 40, 820, 260, 560);
  g1.addColorStop(0, tier.glow);
  g1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 1080, 1350);

  const g2 = ctx.createRadialGradient(220, 1080, 40, 220, 1080, 520);
  g2.addColorStop(0, "rgba(29, 185, 84, 0.14)");
  g2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.fillStyle = "rgba(255,255,255,0.04)";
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

  roundRect(96, 108, 360, 52, 26);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fill();
  ctx.strokeStyle = tier.accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = tier.accent;
  ctx.beginPath();
  ctx.arc(128, 134, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText(" RIZAL WRAPPED - QUIZ ", 150, 142);

  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = "600 32px Inter, sans-serif";
  ctx.fillText("KNOWLEDGE CHECK RESULT", 96, 250);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 72px 'DM Sans', sans-serif";
  ctx.fillText("Your Final Score", 96, 330);

  const cx = 540;
  const cy = 630;
  const radius = 195;

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.09)";
  ctx.lineWidth = 26;
  ctx.stroke();

  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + (Math.PI * 2 * (quizScore / 10));
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, endAngle);
  ctx.strokeStyle = tier.accent;
  ctx.lineWidth = 26;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 132px 'DM Sans', sans-serif";
  ctx.fillText(`${quizScore}/10`, cx, cy + 32);

  ctx.fillStyle = tier.accent;
  ctx.font = "800 30px Inter, sans-serif";
  ctx.fillText(`${pct}% ACCURACY`, cx, cy + 88);
  ctx.textAlign = "left";

  roundRect(96, 900, 888, 250, 32);
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = tier.accent;
  ctx.font = "800 24px Inter, sans-serif";
  ctx.fillText(tier.label, 140, 962);

  ctx.fillStyle = "rgba(248,250,252,0.9)";
  ctx.font = "500 32px Inter, sans-serif";
  const words = tier.note.split(" ");
  let line = "";
  let y = 1022;
  words.forEach((w) => {
    const test = line + w + " ";
    if (ctx.measureText(test).width > 800) {
      ctx.fillText(line.trim(), 140, y);
      line = w + " ";
      y += 46;
    } else {
      line = test;
    }
  });
  ctx.fillText(line.trim(), 140, y);

  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "600 24px Inter, sans-serif";
  ctx.fillText("RZL110 · Mapúa University · José Rizal (1861–1896)", 96, 1236);

  const link = document.createElement("a");
  link.download = "rizal-quiz-result-2026.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Modern Score Card PNG downloaded!");
});
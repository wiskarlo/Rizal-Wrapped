// ==================== RIZAL ARCHETYPE QUIZ (5 QUESTIONS) ====================
const archQuestions = [
  {
    q: "When you face a huge, unfamiliar project, what is your first move?",
    opts: [
      {
        text: "Break it into small daily habits and learn the fundamentals.",
        type: "polyglot",
      },
      {
        text: "Draft a sharp outline or story to explain why it matters.",
        type: "writer",
      },
      {
        text: "Prototype something practical that helps people right away.",
        type: "builder",
      },
      {
        text: "Message friends and mentors to compare notes and ideas.",
        type: "networker",
      },
    ],
  },
  {
    q: "You're traveling abroad on a tight student budget. What gets priority?",
    opts: [
      {
        text: "Local books, museums, and picking up phrases in the language.",
        type: "polyglot",
      },
      {
        text: "A quiet desk, notebooks, and printing your ideas.",
        type: "writer",
      },
      {
        text: "Practical tools, science exhibits, and clinics or workshops.",
        type: "builder",
      },
      {
        text: "Postage, cafés, and meeting fellow students or thinkers.",
        type: "networker",
      },
    ],
  },
  {
    q: "What kind of legacy do you admire most?",
    opts: [
      {
        text: "Mastering multiple disciplines with calm self-discipline.",
        type: "polyglot",
      },
      {
        text: "Writing words that shift how a whole generation thinks.",
        type: "writer",
      },
      {
        text: "Solving real community problems: schools, water, healthcare.",
        type: "builder",
      },
      {
        text: "Building loyal alliances that keep a movement alive.",
        type: "networker",
      },
    ],
  },
  {
    q: "In a group project, which role do you naturally take?",
    opts: [
      {
        text: "The researcher who translates complex topics clearly.",
        type: "polyglot",
      },
      {
        text: "The editor and storyteller who crafts the final narrative.",
        type: "writer",
      },
      {
        text: "The problem-solver who builds the working demo or system.",
        type: "builder",
      },
      {
        text: "The coordinator who keeps everyone aligned and motivated.",
        type: "networker",
      },
    ],
  },
  {
    q: "What keeps you going when progress feels slow?",
    opts: [
      {
        text: "Small nightly wins, just five new root words or concepts a day.",
        type: "polyglot",
      },
      {
        text: "Turning frustration into creative, razor-sharp expression.",
        type: "writer",
      },
      {
        text: "Focusing on tangible service where you are planted.",
        type: "builder",
      },
      {
        text: "Honest conversations with people who share your values.",
        type: "networker",
      },
    ],
  },
];

const archProfiles = {
  polyglot: {
    title: "The Polyglot Scholar",
    tag: "CURIOSITY · DISCIPLINE · 22+ LANGUAGES",
    accent: "#8591ed",
    desc: "You mirror Rizal's relentless curiosity. Like him memorizing five root words a night, you believe mastery comes from quiet, consistent habits, not shortcuts.",
  },
  writer: {
    title: "The Reformist Writer",
    tag: "STORYTELLING · CRITIQUE · NOLI & FILI",
    accent: "#f0a2f5",
    desc: "Words are your sharpest tool. Like Rizal writing Noli Me Tángere and El Filibusterismo, you use clarity, satire, and empathy to spark reflection and change.",
  },
  builder: {
    title: "The Dapitan Builder",
    tag: "SCIENCE · SERVICE · PRACTICAL IMPACT",
    accent: "#e9ad75",
    desc: "Even in tough circumstances, you build useful things. Like Rizal turning his Dapitan exile into a clinic, school, and waterworks project, you lead through action.",
  },
  networker: {
    title: "The Grand Correspondent",
    tag: "ALLIANCE · DIALOGUE · BLUMENTRITT ERA",
    accent: "#8bd8fb",
    desc: "You understand that big ideas grow through connection. Like Rizal's 19th-century letter network, you bridge perspectives and keep people moving together.",
  },
};

let activeArchQuestions = [];
let aIdx = 0;
let scores = { polyglot: 0, writer: 0, builder: 0, networker: 0 };
let currentArchetype = archProfiles.polyglot;

const aStartScreen = document.getElementById("arch-start-screen");
const aActiveWrap = document.getElementById("arch-active-wrap");
const aBody = document.getElementById("arch-body");
const aResult = document.getElementById("arch-result");
const aPill = document.getElementById("arch-progress-pill");
const aBar = document.getElementById("arch-bar-fill");
const aTitle = document.getElementById("arch-q-title");
const aOptList = document.getElementById("arch-opt-list");

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startArchQuiz() {
  activeArchQuestions = shuffleArray(archQuestions).map((item) => ({
    ...item,
    opts: shuffleArray(item.opts),
  }));
  aIdx = 0;
  scores = { polyglot: 0, writer: 0, builder: 0, networker: 0 };
  renderArchQuestion();
}

document.getElementById("arch-start-btn").addEventListener("click", () => {
  aStartScreen.classList.add("hidden");
  aActiveWrap.classList.remove("hidden");
  startArchQuiz();
});

function renderArchQuestion() {
  if (aIdx >= activeArchQuestions.length) {
    aBody.classList.add("hidden");
    aResult.classList.remove("hidden");
    const topKey = Object.keys(scores).reduce((a, b) =>
      scores[a] >= scores[b] ? a : b,
    );
    currentArchetype = archProfiles[topKey];
    document.getElementById("arch-result-title").textContent =
      currentArchetype.title;
    document.getElementById("arch-result-title").style.color =
      currentArchetype.accent;
    document.getElementById("arch-result-tag").textContent =
      currentArchetype.tag;
    document.getElementById("arch-result-desc").textContent =
      currentArchetype.desc;
    return;
  }
  aBody.classList.remove("hidden");
  aResult.classList.add("hidden");
  const item = activeArchQuestions[aIdx];
  aPill.textContent = `Question ${aIdx + 1} of ${activeArchQuestions.length}`;
  aBar.style.width = `${((aIdx + 1) / activeArchQuestions.length) * 100}%`;
  aTitle.textContent = item.q;
  aOptList.innerHTML = "";
  item.opts.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = opt.text;
    btn.addEventListener("click", () => {
      scores[opt.type]++;
      aIdx++;
      renderArchQuestion();
    });
    aOptList.appendChild(btn);
  });
}

document.getElementById("restart-arch-btn").addEventListener("click", () => {
  startArchQuiz();
});

document.getElementById("copy-arch-link").addEventListener("click", () => {
  copyShareLink(window.location.href);
});

document.getElementById("download-arch-png").addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  const metaMap = {
    "The Polyglot Scholar": [
      { k: "LANGUAGES", v: "22+" },
      { k: "SIGNATURE HABIT", v: "5 Words/Night" },
      { k: "MINDSET", v: "Deep Focus" },
    ],
    "The Reformist Writer": [
      { k: "KEY NOVELS", v: "Noli & Fili" },
      { k: "WEAPON", v: "Clarity & Satire" },
      { k: "GOAL", v: "Awakening" },
    ],
    "The Dapitan Builder": [
      { k: "EXILE", v: "1892–1896" },
      { k: "PROJECTS", v: "Clinic & School" },
      { k: "IMPACT", v: "Practical" },
    ],
    "The Grand Correspondent": [
      { k: "KEY ALLY", v: "Blumentritt" },
      { k: "MEDIUM", v: "Letters" },
      { k: "STRENGTH", v: "Alliance" },
    ],
  };

  const stats = metaMap[currentArchetype.title] || [
    { k: "COURSE", v: "RZL110" },
    { k: "ERA", v: "1861–1896" },
    { k: "LEGACY", v: "Reform" },
  ];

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

  const g1 = ctx.createRadialGradient(860, 280, 30, 860, 280, 580);
  g1.addColorStop(0, currentArchetype.accent + "44");
  g1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 1080, 1350);

  const g2 = ctx.createRadialGradient(180, 1100, 40, 180, 1100, 480);
  g2.addColorStop(0, currentArchetype.accent + "22");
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

  roundRect(96, 108, 390, 52, 26);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fill();
  ctx.strokeStyle = currentArchetype.accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = currentArchetype.accent;
  ctx.beginPath();
  ctx.arc(128, 134, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 22px Inter, sans-serif";
  ctx.fillText("MY RIZAL ARCHETYPE · 2026", 150, 142);

  // Title
  ctx.fillStyle = "rgba(255,255,255,0.58)";
  ctx.font = "600 28px Inter, sans-serif";
  ctx.fillText("PERSONALITY MATCH RESULT", 96, 280);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 78px 'DM Sans', sans-serif";
  const titleWords = currentArchetype.title.split(" ");
  let tLine = "";
  let tY = 370;
  titleWords.forEach((w) => {
    const test = tLine + w + " ";
    if (ctx.measureText(test).width > 880) {
      ctx.fillText(tLine.trim(), 96, tY);
      tLine = w + " ";
      tY += 86;
    } else {
      tLine = test;
    }
  });
  ctx.fillText(tLine.trim(), 96, tY);

  const tags = currentArchetype.tag.split("·").map((t) => t.trim());
  let chipX = 96;
  const chipY = tY + 46;
  ctx.font = "700 20px Inter, sans-serif";
  tags.forEach((tag) => {
    const w = ctx.measureText(tag).width + 44;
    roundRect(chipX, chipY, w, 46, 23);
    ctx.fillStyle = currentArchetype.accent + "22";
    ctx.fill();
    ctx.strokeStyle = currentArchetype.accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = currentArchetype.accent;
    ctx.fillText(tag, chipX + 22, chipY + 30);
    chipX += w + 16;
  });

  roundRect(96, chipY + 90, 888, 250, 32);
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "rgba(248, 250, 252, 0.92)";
  ctx.font = "500 34px Inter, sans-serif";
  const words = currentArchetype.desc.split(" ");
  let line = "";
  let y = chipY + 162;
  words.forEach((w) => {
    const test = line + w + " ";
    if (ctx.measureText(test).width > 800) {
      ctx.fillText(line.trim(), 140, y);
      line = w + " ";
      y += 50;
    } else {
      line = test;
    }
  });
  ctx.fillText(line.trim(), 140, y);

  const statY = 980;
  const cardW = 280;
  const gap = 24;
  stats.forEach((s, i) => {
    const sx = 96 + i * (cardW + gap);
    roundRect(sx, statY, cardW, 148, 24);
    ctx.fillStyle = "rgba(255,255,255,0.045)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = currentArchetype.accent;
    ctx.font = "800 18px Inter, sans-serif";
    ctx.fillText(s.k, sx + 26, statY + 52);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 30px 'DM Sans', sans-serif";
    ctx.fillText(s.v, sx + 26, statY + 104);
  });

  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "600 24px Inter, sans-serif";
  ctx.fillText("RZL110 · Mapúa University · José Rizal (1861–1896)", 96, 1236);

  const link = document.createElement("a");
  link.download = "my-rizal-archetype-2026.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Modern Archetype Card PNG downloaded!");
});
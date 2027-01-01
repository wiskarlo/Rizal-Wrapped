// ==================== SHARED TOAST & SHARE LINK ====================
const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

async function copyShareLink(urlToCopy) {
  const link = urlToCopy || window.location.href;
  try {
    await navigator.clipboard.writeText(link);
    showToast("Shareable link copied!");
  } catch {
    showToast("Link: " + link);
  }
}

const headerShareBtn = document.getElementById("header-share-btn");
if (headerShareBtn) {
  headerShareBtn.addEventListener("click", () => copyShareLink());
}

const menuToggle = document.getElementById("menu-toggle");
const navTabs = document.getElementById("nav-tabs");
const mobileShareBtn = document.getElementById("mobile-share-btn");

if (menuToggle && navTabs) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navTabs.classList.toggle("open");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (mobileShareBtn) {
  mobileShareBtn.addEventListener("click", () => copyShareLink());
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

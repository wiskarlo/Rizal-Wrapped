// ==================== ARCHIVE PAGE ====================
document.querySelectorAll(".tl-card").forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.querySelector("h3").textContent;
    showToast(`Milestone: ${title}`);
  });
});

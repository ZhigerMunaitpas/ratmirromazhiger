document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".btn, .card-btn, .big-play").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.style.opacity = "0.6";
      setTimeout(() => btn.style.opacity = "1", 150);
    });
  });
});

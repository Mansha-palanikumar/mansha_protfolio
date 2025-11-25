// Reveal elements on scroll
const items = document.querySelectorAll("[data-animate]");

function reveal() {
  const trigger = window.innerHeight * 0.85;

  items.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if (top < trigger) item.classList.add("visible");
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

const toggle = document.querySelector("header button");
const nav = document.querySelector("header nav");
function menu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}
menu(false);
toggle.onclick = () => menu(!nav.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") menu(false);
});
const banner = document.querySelector("[role=alertdialog]");
banner.onclick = (event) => {
  const button = event.target.closest("button");
  if (button) {
    banner.remove();
    localStorage.setItem("cookieChoice", button.textContent.trim());
  }
};
if (localStorage.getItem("cookieChoice")) banner.remove();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      const end = Number(target.textContent),
        start = performance.now();
      function tick(now) {
        const t = Math.min(1, Math.max(0, (now - start) / 1500));
        target.textContent = Math.round(end * (1 - (1 - t) ** 3));
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  });
  document.querySelectorAll(".counter").forEach((el) => observer.observe(el));
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(32px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 550, easing: "ease-out" },
      );
    }
  });
  document
    .querySelectorAll("main section:not(#home) [style*='transform']")
    .forEach((el) => reveal.observe(el));
}

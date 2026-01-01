// Scroll Reveal
ScrollReveal({
  distance: "60px",
  duration: 1200,
  easing: "ease",
  reset: false
});

ScrollReveal().reveal(".hero h1, .subtitle, .tagline", { interval: 150 });
ScrollReveal().reveal(".btn", { delay: 600, interval: 200 });
ScrollReveal().reveal(".section h2", { origin: "top" });
ScrollReveal().reveal(".section p, .card, .project-card", { origin: "bottom", interval: 120 });

// Active nav on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 150;
    if (top >= offset) current = sec.getAttribute("id");
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const delay = parseFloat(target.dataset.delay || "0");
          target.style.transitionDelay = `${delay}s`;
          target.classList.add("is-visible");
          if (target.classList.contains("logContent")) {
            const logId = target.previousElementSibling;
            const circle = logId && logId.querySelector(".empty-circle");
            if (circle) {
              circle.style.transitionDelay = `${delay}s`;
              circle.classList.add("lit");
            }
          }
          obs.unobserve(target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
  document.querySelectorAll(".empty-circle").forEach((c) => c.classList.add("lit"));
}

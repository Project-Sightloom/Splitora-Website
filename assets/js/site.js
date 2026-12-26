(() => {
  "use strict";

  const button = document.querySelector(".menu");
  const navigation = document.querySelector("#navlinks");

  if (button && navigation) {
    const setExpanded = (expanded) => {
      button.setAttribute("aria-expanded", String(expanded));
      button.setAttribute("aria-label", expanded ? "Close navigation menu" : "Open navigation menu");
      navigation.classList.toggle("open", expanded);
    };

    button.addEventListener("click", () => {
      setExpanded(button.getAttribute("aria-expanded") !== "true");
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) setExpanded(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setExpanded(false);
        button.focus();
      }
    });
  }

  const tabs = Array.from(document.querySelectorAll("[data-feature-filter]"));
  const cards = Array.from(document.querySelectorAll("[data-feature-card]"));

  if (tabs.length && cards.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.featureFilter;
        tabs.forEach((item) => {
          const active = item === tab;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", String(active));
          item.tabIndex = active ? 0 : -1;
        });

        cards.forEach((card) => {
          const show = filter === "all" || card.dataset.featureCard === filter;
          card.classList.toggle("is-filtered-out", !show);
          card.setAttribute("aria-hidden", String(!show));
        });
      });

      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const current = tabs.indexOf(tab);
        const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 :
          (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        tabs[next].click();
      });
    });
    tabs.forEach((tab, index) => { tab.tabIndex = index === 0 ? 0 : -1; });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(
    ".hero-grid > div, .intro-grid > div, .steps article, .feature, .values-grid > div, .closing .wrap > *"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    revealItems.forEach((item) => item.classList.add("reveal"));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();

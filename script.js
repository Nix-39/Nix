// ---------- Aktiv nav-länk utifrån synlig sektion ----------

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => navObserver.observe(section));

// ---------- Tona in korten när de rullas in i vy ----------

const cards = document.querySelectorAll(".card");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach((card) => revealObserver.observe(card));

// ---------- Öppna / stäng kort som modal ----------

const overlay = document.getElementById("overlay");

function openCard(card) {
  // Stäng ev. redan öppet kort först
  document.querySelectorAll(".card.expanded").forEach((c) => {
    if (c !== card) closeCard(c);
  });

  card.classList.add("expanded");
  card.setAttribute("aria-expanded", "true");
  document.body.classList.add("card-open");

  // Två animationsramar för att säkerställa att "expanded" hinner
  // appliceras innan "open" läggs till, så övergången animeras.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => card.classList.add("open"));
  });
}

function closeCard(card) {
  card.classList.remove("open");
  card.setAttribute("aria-expanded", "false");
  document.body.classList.remove("card-open");

  const handleTransitionEnd = (e) => {
    if (e.propertyName === "transform") {
      card.classList.remove("expanded");
      card.removeEventListener("transitionend", handleTransitionEnd);
    }
  };
  card.addEventListener("transitionend", handleTransitionEnd);
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    if (!card.classList.contains("expanded")) {
      openCard(card);
    }
  });

  card.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && !card.classList.contains("expanded")) {
      e.preventDefault();
      openCard(card);
    }
  });

  const closeBtn = card.querySelector(".card-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeCard(card);
    });
  }
});

overlay.addEventListener("click", () => {
  const openCardEl = document.querySelector(".card.expanded");
  if (openCardEl) closeCard(openCardEl);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const openCardEl = document.querySelector(".card.expanded");
    if (openCardEl) closeCard(openCardEl);
  }
});
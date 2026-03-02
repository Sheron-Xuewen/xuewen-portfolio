// Footer year
(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

function normalize(s) {
  return (s || "").toLowerCase().trim();
}
function qsa(sel) {
  try { return Array.from(document.querySelectorAll(sel)); }
  catch { return []; }
}

document.addEventListener("DOMContentLoaded", () => {
  // Filters + search
  const chips = qsa(".chip");
  const cards = qsa(".project-card");
  const searchInput = document.getElementById("searchInput");

  let activeFilter = "all";
  let activeQuery = "";

  function matches(card) {
    const cat = card.getAttribute("data-category") || "";
    const keywords = normalize(card.getAttribute("data-keywords"));
    const text = normalize(card.innerText);

    const filterOk = (activeFilter === "all") || (cat === activeFilter);
    const q = normalize(activeQuery);
    const queryOk = !q || keywords.includes(q) || text.includes(q);

    return filterOk && queryOk;
  }

  function apply() {
    cards.forEach(card => {
      card.style.display = matches(card) ? "" : "none";
    });
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter || "all";
      apply();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      activeQuery = e.target.value || "";
      apply();
    });

    // ESC clears search quickly
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchInput.value = "";
        activeQuery = "";
        apply();
      }
    });
  }

  apply();

  // Card click opens main project link
  function openHref(card) {
    const href = card.getAttribute("data-href");
    if (!href) return;
    window.open(href, "_blank", "noopener");
  }

  cards.forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest("a")) return;
      openHref(card);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHref(card);
      }
    });
  });

  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("navMenu");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const visible = nav.style.display === "flex";
      nav.style.display = visible ? "none" : "flex";

      if (!visible) {
        nav.style.flexDirection = "column";
        nav.style.position = "absolute";
        nav.style.top = "64px";
        nav.style.right = "12px";
        nav.style.background = "rgba(255,255,255,.86)";
        nav.style.backdropFilter = "blur(14px) saturate(1.2)";
        nav.style.border = "1px solid rgba(17,24,39,.12)";
        nav.style.borderRadius = "14px";
        nav.style.padding = "10px";
        nav.style.gap = "8px";
        nav.style.boxShadow = "0 18px 50px rgba(17,24,39,.12)";
      }
    });
  }
});
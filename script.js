(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (!menuToggle || !mobileNav) return;

  const setOpen = (open) => {
    mobileNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  };

  // Initial state
  setOpen(false);

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  // Close on link click (layout-only)
  mobileNav.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a");
    if (!link) return;
    setOpen(false);
  });

  // Layout sample: prevent newsletter default submit
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }
})();


document.addEventListener("DOMContentLoaded", () => {
  const filterBtn = document.querySelector(".catalog-sorting__filter-btn");
  const mobileFilters = document.querySelector(".catalog-filters-mobile");
  const closeBtn = document.querySelector(".catalog-filters-mobile__close");
  const overlay = document.querySelector(".catalog-filters-mobile__overlay");
  const body = document.body;

  if (!filterBtn || !mobileFilters || !closeBtn || !overlay) return;

  const openFilters = () => {
    filterBtn.setAttribute("aria-expanded", "true");
    mobileFilters.setAttribute("aria-hidden", "false");
    mobileFilters.classList.add("catalog-filters-mobile--active");
    body.classList.add("no-scroll");
  };

  const closeFilters = () => {
    filterBtn.setAttribute("aria-expanded", "false");
    mobileFilters.setAttribute("aria-hidden", "true");
    mobileFilters.classList.remove("catalog-filters-mobile--active");
    body.classList.remove("no-scroll");
  };

  // Open filters on filter button click
  filterBtn.addEventListener("click", () => {
    const isExpanded = filterBtn.getAttribute("aria-expanded") === "true";

    if (isExpanded) {
      closeFilters();
    } else {
      openFilters();
    }
  });

  // Close filters on close button click
  closeBtn.addEventListener("click", closeFilters);

  // Close filters on overlay click
  overlay.addEventListener("click", closeFilters);

  // Close filters on Escape key press
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileFilters.classList.contains("catalog-filters-mobile--active")) {
      closeFilters();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll("[data-filter]");
  const groups = document.querySelectorAll("[data-group]");

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filters.forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });

      groups.forEach((group) => {
        group.classList.toggle("is-hidden", selected !== "all" && group.dataset.group !== selected);
      });
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const stage = document.querySelector(".research-stage");
  if (!stage) return;

  const branches = Array.from(stage.querySelectorAll(".branch"));
  const desktop = window.matchMedia("(min-width: 48rem)");

  function select(branch) {
    stage.classList.toggle("has-selection", Boolean(branch));

    for (const item of branches) {
      const active = item === branch;
      item.classList.toggle("is-selected", active);
      item.querySelector("button").setAttribute("aria-expanded", String(active));
      item.querySelector(".branch-reading").inert = !active;
    }
  }

  for (const branch of branches) {
    const button = branch.querySelector("button");
    button.addEventListener("click", event => {
      const close = branch.classList.contains("is-selected") && (!desktop.matches || event.detail === 0);
      select(close ? null : branch);
    });
    branch.addEventListener("pointerenter", event => {
      if (desktop.matches && event.pointerType === "mouse") select(branch);
    });
    branch.addEventListener("pointerleave", event => {
      if (desktop.matches && event.pointerType === "mouse" && branch.classList.contains("is-selected")) select(null);
    });
  }

  stage.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const active = stage.querySelector(".is-selected button");
      select(null);
      active?.focus();
    }
    if (!["ArrowLeft", "ArrowRight"].includes(event.key) || !event.target.matches(".branch h2 button")) return;
    event.preventDefault();
    const current = branches.findIndex(branch => branch.contains(event.target));
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const next = branches[(current + offset + branches.length) % branches.length];
    select(next);
    next.querySelector("button").focus();
  });

  select(null);
  stage.classList.add("is-enhanced");
});

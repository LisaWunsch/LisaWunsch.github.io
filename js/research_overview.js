/** Renders data/profile.json's `researchOverview` paragraphs at the top of research.html. */
Site.load("./data/profile.json", "research-overview-container", (container, profile) => {
  if (!profile.researchOverview || !profile.researchOverview.length) return;

  profile.researchOverview.forEach((paragraph) => {
    const p = Site.el("p", "item-description");
    // trusted site-owner content; innerHTML allows inline markup (e.g. <strong>)
    p.innerHTML = paragraph;
    p.querySelectorAll("a").forEach(a => a.setAttribute("rel", "noopener"));
    container.appendChild(p);
  });
});

/** Renders data/teaching.json (object with institution + courses array, newest first). */
Site.load("./data/teaching.json", "teaching-container", (container, data) => {
  const institution = data.institution || null;
  const courses = Array.isArray(data) ? data : (data.courses || []);

  if (institution) {
    container.appendChild(Site.el("p", "teaching-institution", institution));
  }

  const hasEvalScores = courses.some(c =>
    c.evaluation && c.evaluation.some(e => e.score != null)
  );

  courses.forEach(({ title, role, term, description, pdfPath, evaluation, links }) => {
    const item = Site.el("div", "item");

    const titleEl = Site.el("p", "item-title", title);
    if (pdfPath) {
      const a = Site.link(pdfPath, title);
      titleEl.textContent = "";
      titleEl.appendChild(a);
    }
    item.appendChild(titleEl);

    const overall = evaluation && evaluation.find(e => e.label === "Overall Impression");
    const overallText = overall && overall.score != null
      ? "Overall Impression: " + overall.score
      : null;
    const meta = [role, term, overallText].filter(Boolean).join(" — ");
    if (meta) item.appendChild(Site.el("p", "item-meta", meta));

    if (description) item.appendChild(Site.el("p", "item-description", description));

    if (links && links.length) {
      const linksEl = Site.el("p", "paper-links");
      links.forEach(({ label, url }) => linksEl.appendChild(Site.link(url, label)));
      item.appendChild(linksEl);
    }

    container.appendChild(item);
  });

  if (hasEvalScores) {
    container.appendChild(Site.el("p", "teaching-footnote", "Evaluation scores: 1 (best) – 5 (worst)"));
  }
    if (courses.some(c => c.title && c.title.includes("*"))) {
    container.appendChild(Site.el("p", "teaching-footnote", "* Newly developed course"));
  }
});

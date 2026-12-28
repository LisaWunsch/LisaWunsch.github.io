/** Appends one cv-entry (period/title/institution/note/links) to a cv-section block. */
function appendCvEntry(block, { period, title, institution, note, links, pdfPath }) {
  const entry = Site.el("div", "cv-entry");
  if (period) entry.appendChild(Site.el("span", "cv-period", period));
  const body = Site.el("div", "cv-entry-body");
  if (title) {
    const titleEl = Site.el("p", "cv-entry-title");
    if (pdfPath) titleEl.appendChild(Site.link(pdfPath, title));
    else titleEl.textContent = title;
    body.appendChild(titleEl);
  }
  if (institution) body.appendChild(Site.el("p", "cv-entry-meta", institution));
  if (note) body.appendChild(Site.el("p", "cv-entry-note", note));
  if (links && links.length) {
    const linksEl = Site.el("p", "paper-links");
    links.forEach(({ label, url }) => linksEl.appendChild(Site.link(url, label)));
    body.appendChild(linksEl);
  }
  entry.appendChild(body);
  block.appendChild(entry);
}

/** Builds the live "Publications" cv-section from publications.json + working_papers.json. */
function buildPublicationsBlock(pubs, workingPapers) {
  const all = [...(pubs || []), ...(workingPapers || [])];
  if (!all.length) return null;

  all.sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));

  const block = Site.el("div", "cv-section");
  block.appendChild(Site.el("h3", "cv-section-heading", "Publications"));
  all.forEach(({ title, authors, publication, year, url }) => {
    appendCvEntry(block, { period: year, title, institution: authors, note: publication, pdfPath: url });
  });
  return block;
}

/** Renders data/cv.json into the CV page, plus live Publications and Teaching sections. */
Site.load("./data/cv.json", "cv-container", async (container, data) => {
  if (data.pdfPath) {
    const p = Site.el("p", "cv-pdf");
    const a = Site.link(data.pdfPath, "Download CV (PDF)");
    p.appendChild(a);
    container.appendChild(p);
  }

  const [pubs, workingPapers] = await Promise.all([
    Site.fetchJSON("./data/publications.json"),
    Site.fetchJSON("./data/working_papers.json"),
  ]);
  const publicationsBlock = buildPublicationsBlock(pubs, workingPapers);

  (data.sections || []).forEach(({ heading, entries }) => {
    if (!entries || !entries.length) return;
    const block = Site.el("div", "cv-section");
    block.appendChild(Site.el("h3", "cv-section-heading", heading));
    entries.forEach((entry) => appendCvEntry(block, entry));
    container.appendChild(block);

    if (heading === "Degrees" && publicationsBlock) container.appendChild(publicationsBlock);
  });

  const teaching = await Site.fetchJSON("./data/teaching.json");
  const courses = teaching && (Array.isArray(teaching) ? teaching : teaching.courses);
  if (courses && courses.length) {
    const block = Site.el("div", "cv-section");
    block.appendChild(Site.el("h3", "cv-section-heading", "Teaching"));
    if (teaching.institution) block.appendChild(Site.el("p", "cv-entry-meta", teaching.institution));

    courses.forEach(({ title, role, term, pdfPath, evaluation, links }) => {
      const overall = evaluation && evaluation.find((e) => e.label === "Overall Impression");
      const overallText = overall && overall.score != null ? `Overall Impression: ${overall.score}` : null;
      appendCvEntry(block, {
        period: term,
        title,
        institution: [role, overallText].filter(Boolean).join(" — "),
        links,
        pdfPath,
      });
    });

    container.appendChild(block);
  }
});

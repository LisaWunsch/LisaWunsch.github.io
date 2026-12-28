/**
 * Renders the homepage "Publications" section by merging
 * data/publications.json (published papers) and data/working_papers.json
 * (preprints), newest year first. Each still uses its own schema/file —
 * see .claude/skills/update-site-data/references/schemas.md.
 */
(async () => {
  const container = document.getElementById("publications-home-container");
  if (!container) return;

  const [pubs, workingPapers] = await Promise.all([
    Site.fetchJSON("./data/publications.json"),
    Site.fetchJSON("./data/working_papers.json"),
  ]);

  const all = [...(pubs || []), ...(workingPapers || [])];
  if (!all.length) return;

  all.sort((a, b) => (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0));
  all.forEach((paper) => container.appendChild(Site.paperCard(paper)));

  const section = container.closest("section");
  if (section) section.hidden = false;
})();

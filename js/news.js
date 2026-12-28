/** Renders data/news.json with toggleable year / category views. */
Site.load("./data/news.json", "news-container", (container, years) => {
  const categoryLabels = { Publication: "Publications", Media: "Media Coverage", Talk: "Talks", Award: "Awards & Scholarships", Training: "Further Training" };
  const categoryOrder  = ["Publication", "Media", "Talk", "Award", "Training"];

  // Flatten all items, preserving year for category view
  const allItems = [];
  years.forEach(({ year, items }) => {
    (items || []).forEach(item => allItems.push({ ...item, year }));
  });

  function renderNewsItem({ type, htmltext, year }, showYear) {
    const li = document.createElement("li");
    if (showYear) li.appendChild(Site.el("span", "news-year-tag", year));
    if (type) li.appendChild(Site.el("span", "news-type news-type--" + type.toLowerCase(), type));
    const span = document.createElement("span");
    span.innerHTML = htmltext;
    span.querySelectorAll("a").forEach(a => a.setAttribute("rel", "noopener"));
    li.appendChild(span);
    return li;
  }

  function renderByYear() {
    container.innerHTML = "";
    years.forEach(({ year, items }) => {
      if (!items || !items.length) return;
      const group = Site.el("div", "news-year");
      group.appendChild(Site.el("h3", null, year));
      const list = Site.el("ul", "news-list");
      items.forEach(item => list.appendChild(renderNewsItem(item, false)));
      group.appendChild(list);
      container.appendChild(group);
    });
  }

  function renderByCategory() {
    container.innerHTML = "";
    const groups = {};
    allItems.forEach(item => {
      const t = item.type || "Other";
      if (!groups[t]) groups[t] = [];
      groups[t].push(item);
    });

    const keys = [
      ...categoryOrder.filter(t => groups[t]),
      ...Object.keys(groups).filter(t => !categoryOrder.includes(t)).sort()
    ];

    keys.forEach(type => {
      const group = Site.el("div", "news-year");
      group.appendChild(Site.el("h3", null, categoryLabels[type] || type));
      const list = Site.el("ul", "news-list");
      groups[type].forEach(item => list.appendChild(renderNewsItem(item, true)));
      group.appendChild(list);
      container.appendChild(group);
    });
  }

  // Insert toggle controls between the h2 and the list
  const section = container.closest("section");
  const h2 = section && section.querySelector("h2");
  if (h2) {
    const controls = Site.el("div", "news-controls");
    const btnYear = Site.el("button", "news-sort-btn news-sort-btn--active", "By Year");
    const btnCat  = Site.el("button", "news-sort-btn", "By Category");
    controls.appendChild(btnYear);
    controls.appendChild(btnCat);
    h2.after(controls);

    btnYear.addEventListener("click", () => {
      btnYear.classList.add("news-sort-btn--active");
      btnCat.classList.remove("news-sort-btn--active");
      renderByYear();
    });
    btnCat.addEventListener("click", () => {
      btnCat.classList.add("news-sort-btn--active");
      btnYear.classList.remove("news-sort-btn--active");
      renderByCategory();
    });
  }

  renderByYear();
});

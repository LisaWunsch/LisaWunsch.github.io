/**
 * Renders the homepage "Contact" section from data/profile.json's
 * existing `email` and `links` fields (no separate data file).
 */
Site.load("./data/profile.json", "contact-container", (container, profile) => {
  if (!profile.email && !(profile.links && profile.links.length)) return;

  if (profile.email) {
    container.appendChild(Site.el("p", "contact-email", profile.email));
  }

  if (profile.links && profile.links.length) {
    const list = Site.el("ul", "profile-links");
    profile.links.forEach(({ label, url, icon }) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = url;
      a.className = "profile-link-icon";
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", label);
      a.title = label;
      if (icon) {
        const i = document.createElement("i");
        i.className = icon;
        i.setAttribute("aria-hidden", "true");
        a.appendChild(i);
      } else {
        a.textContent = label;
      }
      li.appendChild(a);
      list.appendChild(li);
    });
    container.appendChild(list);
  }
});

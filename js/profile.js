/** Renders data/profile.json into the About section, nav, title, and footer. */
Site.load("./data/profile.json", "profile-container", (container, profile) => {
  if (profile.name) {
    document.title = profile.name;
    const navName = document.getElementById("nav-name");
    if (navName) navName.textContent = profile.name;
    const footer = document.getElementById("footer-text");
    if (footer) {
      // trusted site-owner content; innerHTML allows the attribution link
      footer.innerHTML = `© ${new Date().getFullYear()} ${profile.name} · Site based on the <a href="https://github.com/mr-devs/cc-academic-website" target="_blank" rel="noopener">cc-academic-website</a> template`;
    }
  }

  const wrapper = Site.el("div", "profile");
  const body = Site.el("div", "profile-body");

  body.appendChild(Site.el("h1", null, profile.name || ""));

  if (profile.title || profile.affiliation) {
    const role = [profile.title, profile.affiliation].filter(Boolean).join(" | ");
    body.appendChild(Site.el("p", "profile-role", role));
  }

  (profile.bio || []).forEach((paragraph) => {
    const p = Site.el("p", "profile-bio");
    // bio is trusted site-owner content; innerHTML allows inline links
    p.innerHTML = paragraph;
    p.querySelectorAll("a").forEach(a => a.setAttribute("rel", "noopener"));
    body.appendChild(p);
  });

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
    body.appendChild(list);
  }

  if (profile.photoPath) {
    const img = Site.el("img", "profile-photo");
    img.src = profile.photoPath;
    img.alt = profile.name || "Profile photo";
    wrapper.appendChild(img);
  }

  wrapper.appendChild(body);
  container.appendChild(wrapper);

  // --- Research interests -------------------------------------------------
  if ((profile.topics && profile.topics.length) || (profile.methods && profile.methods.length)) {
    const section = Site.el("div", "interests-section");

    const header = Site.el("div", "interests-header");
    header.appendChild(Site.el("h2", "home-heading", "Research Interests"));
    const explore = Site.el("a", "interests-explore", "Explore research \u2192");
    explore.href = "./research.html";
    header.appendChild(explore);
    section.appendChild(header);

    if (profile.topics && profile.topics.length) {
      const topics = Site.el("div", "interests-topics");
      profile.topics.forEach((topic) => {
        topics.appendChild(Site.el("div", "interest-col", topic));
      });
      section.appendChild(topics);
    }

    if (profile.methods && profile.methods.length) {
      const p = Site.el("p", "interests-methods");
      p.appendChild(Site.el("span", "methods-label", "Methods"));
      p.appendChild(document.createTextNode(profile.methods.join(" | ")));
      section.appendChild(p);
    }

    container.appendChild(section);
  }

  // --- Publications / News teasers ----------------------------------------
  const teasers = Site.el("div", "home-teasers");

  const pubTeaser = Site.el("div", "teaser");
  pubTeaser.appendChild(Site.el("h2", "home-heading", "Publications"));
  const pubLink = Site.el("a", null, "Publications & working papers \u2192");
  pubLink.href = "#publications";
  pubTeaser.appendChild(pubLink);
  teasers.appendChild(pubTeaser);

  const newsTeaser = Site.el("div", "teaser");
  newsTeaser.appendChild(Site.el("h2", "home-heading", "News"));
  const newsLink = Site.el("a", null, "Recent updates \u2192");
  newsLink.href = "#news";
  newsTeaser.appendChild(newsLink);
  teasers.appendChild(newsTeaser);

  container.appendChild(teasers);
});

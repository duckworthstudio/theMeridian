(() => {
  const projectId = "02k4k7fy";
  const dataset = "production";

  const query = `*[
    _type == "post" &&
    defined(slug.current)
  ] | order(publishedAt desc)[0...8]{
    title,
    "slug": slug.current,
    excerpt,
    category,
    publishedAt
  }`;

  const endpoint =
    `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}` +
    `?query=${encodeURIComponent(query)}`;

  const known = new Set(
    [...document.querySelectorAll('a[href*="/posts/"]')]
      .map(a => a.getAttribute("href"))
  );

  const main = document.querySelector("#main");
  if (!main) return;

  const panel = document.createElement("section");
  panel.setAttribute("aria-live", "polite");
  panel.style.cssText =
    "max-width:1100px;margin:20px auto;padding:16px";

  const heading = document.createElement("h2");
  heading.textContent = "Latest updates";
  heading.style.marginBottom = "12px";

  const list = document.createElement("div");
  list.style.cssText =
    "display:grid;gap:12px";

  panel.append(heading, list);

  async function update() {
    if (document.hidden) return;

    try {
      const response = await fetch(endpoint);
      if (!response.ok) return;

      const data = await response.json();

      const categoryMatch = location.pathname.match(
        /^\/category\/([^/]+)/
      );

      const stories = (data.result || []).filter(
        story => !categoryMatch ||
          story.category === categoryMatch[1]
      );

      for (const story of stories.reverse()) {
        const href = `/posts/${encodeURIComponent(story.slug)}/`;

        if (known.has(href)) continue;

        const article = document.createElement("article");
        article.style.cssText =
          "padding:15px;border:1px solid #aaa;border-radius:10px";

        const title = document.createElement("h3");
        const link = document.createElement("a");

        link.href = href;
        link.textContent = story.title;
        link.style.color = "inherit";

        title.append(link);

        const description = document.createElement("p");
        description.textContent = story.excerpt || "";

        article.append(title, description);
        list.prepend(article);
        known.add(href);

        if (!panel.isConnected) {
          main.prepend(panel);
        }
      }
    } catch (error) {
      console.warn("Live news update unavailable", error);
    }
  }

  const listing =
    location.pathname === "/" ||
    /^\/category\/[^/]+\/?$/.test(location.pathname);

  if (!listing) return;

  update();
  setInterval(update, 30000);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) update();
  });
})();

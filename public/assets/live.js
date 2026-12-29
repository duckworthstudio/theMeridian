
(() => {
  "use strict";

  const CHECK_INTERVAL = 10000;
  const VERSION_URL = "/content-version.json";

  const script = document.querySelector(
    'script[src*="live.js"]'
  );

  const pageVersion = script?.dataset.version;

  if (!pageVersion) {
    console.warn("Page version not found");
    return;
  }

  let checking = false;
  let reloading = false;

  async function checkForUpdates() {
    if (document.hidden || checking || reloading) return;

    checking = true;

    try {
      const response = await fetch(
        `${VERSION_URL}?t=${Date.now()}`,
        { cache: "no-store" }
      );

      if (!response.ok) return;

      const data = await response.json();

      if (data.version && data.version !== pageVersion) {
        reloading = true;
        window.location.reload();
      }
    } catch (error) {
      console.warn("Automatic update check failed:", error);
    } finally {
      checking = false;
    }
  }

  checkForUpdates();
  setInterval(checkForUpdates, CHECK_INTERVAL);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkForUpdates();
  });
})();

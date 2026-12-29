
(() => {
  "use strict";

  const CHECK_INTERVAL = 10000;
  const VERSION_URL = "/content-version.json";

  let currentVersion = null;
  let checking = false;

  async function checkForUpdates() {
    if (document.hidden || checking) return;

    checking = true;

    try {
      const response = await fetch(
        `${VERSION_URL}?t=${Date.now()}`,
        { cache: "no-store" }
      );

      if (!response.ok) return;

      const data = await response.json();

      if (!data.version) return;

      if (currentVersion === null) {
        currentVersion = data.version;
        return;
      }

      if (data.version !== currentVersion) {
        location.reload();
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

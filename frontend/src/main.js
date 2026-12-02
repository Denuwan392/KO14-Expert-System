import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/noto-sans-sinhala/400.css";
import "@fontsource/noto-sans-sinhala/600.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@/styles/main.css";

import { renderRoute } from "@/app/router.js";
import { store } from "@/app/store.js";
import { apiClient } from "@/services/apiClient.js";

async function syncBackendStatus() {
  try {
    const [health, info] = await Promise.all([
      apiClient.getHealth({ timeoutMs: 4000 }),
      apiClient.getSystemInfo({ timeoutMs: 4000 }),
    ]);
    store.backendOnline = health?.status === "ok";
    store.systemInfo = info;
  } catch {
    store.backendOnline = false;
    store.systemInfo = null;
  }
}

async function init() {
  const mount = document.getElementById("root");
  if (!mount) return;

  store.setTheme(store.theme);
  await syncBackendStatus();

  const render = () => renderRoute(mount);
  store.subscribe(render);
  window.addEventListener("hashchange", render);

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const input = document.getElementById("globalSearch");
      if (input) input.focus();
    }
  });

  render();
}

document.addEventListener("DOMContentLoaded", init);

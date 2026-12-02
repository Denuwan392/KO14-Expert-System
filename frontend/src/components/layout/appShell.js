import { store } from "@/app/store.js";
import { ko14LogoSvg, refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { el } from "@/utils/dom.js";

const NAV_GROUPS = [
  {
    groupKey: "nav.groupWorkspace",
    items: [
      { route: "dashboard", labelKey: "nav.dashboard", icon: "layout-dashboard" },
      { route: "consultation", labelKey: "nav.consultation", icon: "stethoscope" },
      { route: "acquisition", labelKey: "nav.acquisition", icon: "git-branch" },
      { route: "inference", labelKey: "nav.inference", icon: "microscope" },
    ],
  },
  {
    groupKey: "nav.groupKnowledge",
    items: [
      { route: "knowledge", labelKey: "nav.knowledge", icon: "database" },
      { route: "rules", labelKey: "nav.rules", icon: "file-code-2" },
      { route: "sources", labelKey: "nav.sources", icon: "book-marked" },
      { route: "review", labelKey: "nav.review", icon: "clipboard-check" },
    ],
  },
  {
    groupKey: "nav.groupResearch",
    items: [
      { route: "evaluation", labelKey: "nav.evaluation", icon: "flask-conical" },
      { route: "methodology", labelKey: "nav.methodology", icon: "book-open" },
    ],
  },
];

export function renderAppShell(mount, activeRoute, breadcrumbLabel) {
  const locale = store.locale;
  const siClass = locale === "si" ? "si" : "";

  const sidebar = el(
    "aside",
    {
      id: "sidebar",
      class:
        "no-print w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] flex flex-col fixed lg:sticky top-0 h-screen z-30 transition-transform -translate-x-full lg:translate-x-0",
    },
    [
      el("div", { class: "h-16 border-b border-[var(--border)] flex items-center justify-between px-5" }, [
        el("a", { href: "#/", class: "flex items-center gap-2.5" }, [
          ko14LogoSvg(22),
          el("span", { class: "font-display font-medium tracking-tightest" }, "KO14"),
        ]),
        el(
          "button",
          {
            type: "button",
            class: "lg:hidden p-1 text-[var(--text-3)]",
            "aria-label": "Close navigation menu",
            onclick: () => sidebar.classList.add("-translate-x-full"),
          },
          el("i", { "data-lucide": "x", class: "w-4 h-4" }),
        ),
      ]),

      el("div", { class: "px-5 py-3 border-b border-[var(--border)] bg-[var(--surface-2)] space-y-1.5" }, [
        el("div", { class: "flex items-center justify-between gap-2" }, [
          el("span", { class: "font-mono text-[0.65rem] tracking-widest text-[var(--text-3)] uppercase" }, "Engine"),
          el("span", { class: `badge ${store.backendOnline ? "badge-emerald" : "badge-red"}` }, [
            el("span", {
              class: "w-1.5 h-1.5 rounded-full",
              style: `background:${store.backendOnline ? "var(--emerald)" : "var(--red)"}`,
            }),
            store.backendOnline ? t("common.backendConnected", locale) : t("common.backendOffline", locale),
          ]),
        ]),
        store.systemInfo
          ? el("div", { class: "font-mono text-[11px] text-[var(--text-3)]" }, `v${store.systemInfo.version} · ${store.systemInfo.engine}`)
          : null,
      ]),

      el(
        "nav",
        { class: "flex-1 overflow-y-auto py-4 px-3 space-y-0.5", "aria-label": "Workspace navigation" },
        NAV_GROUPS.flatMap((group, gIdx) => [
          el(
            "div",
            { class: `font-mono text-[0.65rem] tracking-widest text-[var(--text-3)] uppercase px-3 py-2 ${gIdx > 0 ? "mt-3" : ""}` },
            t(group.groupKey, locale),
          ),
          ...group.items.map((item) =>
            el(
              "a",
              {
                href: `#/app/${item.route}`,
                class: `nav-item ${activeRoute === item.route ? "active" : ""}`,
                onclick: () => sidebar.classList.add("-translate-x-full"),
              },
              [
                el("i", { "data-lucide": item.icon, class: "w-4 h-4 shrink-0" }),
                el("span", {}, t(item.labelKey, locale)),
              ],
            ),
          ),
        ]),
      ),

      el("div", { class: "border-t border-[var(--border)] p-4 space-y-2" }, [
        el(
          "button",
          {
            type: "button",
            class: "btn w-full justify-between !py-2 text-xs",
            onclick: () => store.toggleLocale(),
          },
          [
            el("span", { class: "flex items-center gap-2" }, [
              el("i", { "data-lucide": "languages", class: "w-3.5 h-3.5" }),
              t("common.language", locale),
            ]),
            el("span", { class: "font-mono text-[var(--text-3)] uppercase" }, locale),
          ],
        ),
        el(
          "button",
          {
            type: "button",
            class: "btn w-full justify-between !py-2 text-xs",
            onclick: () => store.toggleTheme(),
          },
          [
            el("span", { class: "flex items-center gap-2" }, [
              el("i", { "data-lucide": store.theme === "dark" ? "sun" : "moon", class: "w-3.5 h-3.5" }),
              t("common.theme", locale),
            ]),
            el("span", { class: "font-mono text-[var(--text-3)] uppercase" }, store.theme),
          ],
        ),
        el(
          "a",
          { href: "#/", class: "btn btn-ghost w-full justify-center !py-2 text-xs" },
          [
            el("i", { "data-lucide": "arrow-left", class: "w-3.5 h-3.5" }),
            t("landing.exitToLanding", locale),
          ],
        ),
      ]),
    ],
  );

  const searchInput = el("input", {
    id: "globalSearch",
    type: "search",
    class: "bg-transparent outline-none text-xs w-52 placeholder:text-[var(--text-3)]",
    placeholder: t("common.searchPlaceholder", locale),
    "aria-label": "Global search across rules",
    onkeydown: (e) => {
      if (e.key === "Enter" && searchInput.value.trim()) {
        const q = searchInput.value.trim();
        location.hash = `#/app/rules?q=${encodeURIComponent(q)}`;
      }
    },
  });

  const contentArea = el("div", { id: "appContent", class: "p-5 lg:p-8 max-w-7xl mx-auto w-full" });

  const shell = el("div", { class: `flex min-h-screen ${siClass}` }, [
    sidebar,
    el("main", { class: "flex-1 min-w-0 flex flex-col" }, [
      el(
        "header",
        {
          class:
            "no-print sticky top-0 z-20 h-16 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md flex items-center justify-between px-5 lg:px-8 gap-3",
        },
        [
          el("div", { class: "flex items-center gap-3 min-w-0" }, [
            el(
              "button",
              {
                type: "button",
                class: "lg:hidden p-1.5 border border-[var(--border)] rounded-sm",
                "aria-label": "Open navigation menu",
                onclick: () => sidebar.classList.remove("-translate-x-full"),
              },
              el("i", { "data-lucide": "menu", class: "w-4 h-4" }),
            ),
            el("div", { class: "flex items-center gap-2 text-sm min-w-0" }, [
              el("span", { class: "font-mono text-xs text-[var(--text-3)] uppercase tracking-widest" }, "KO14"),
              el("i", { "data-lucide": "chevron-right", class: "w-3 h-3 text-[var(--text-3)] shrink-0" }),
              el("span", { class: "text-[var(--text)] truncate font-medium" }, breadcrumbLabel),
            ]),
          ]),
          el("div", { class: "flex items-center gap-3" }, [
            el(
              "div",
              { class: "hidden md:flex items-center gap-2 px-3 py-1.5 border border-[var(--border)] rounded-sm bg-[var(--surface)]" },
              [
                el("i", { "data-lucide": "search", class: "w-3.5 h-3.5 text-[var(--text-3)]" }),
                searchInput,
                el("span", { class: "font-mono text-[0.65rem] text-[var(--text-3)]" }, "⌘K"),
              ],
            ),
          ]),
        ],
      ),
      contentArea,
    ]),
  ]);

  mount.innerHTML = "";
  mount.appendChild(shell);
  refreshIcons(shell);
  return contentArea;
}

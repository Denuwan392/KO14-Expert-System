import { store } from "@/app/store.js";
import { renderEmpty, renderError, renderLoading, renderNotice } from "@/components/feedback/states.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { el } from "@/utils/dom.js";

export async function renderDashboardPage(container) {
  const locale = store.locale;
  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  root.appendChild(
    el("div", { class: "space-y-2" }, [
      el("div", { class: "flex flex-wrap items-center gap-2" }, [
        el("span", { class: "badge badge-bronze" }, "KO14 / SIT 01"),
        store.systemInfo
          ? el("span", { class: "badge" }, `v${store.systemInfo.version} · ${store.systemInfo.engine}`)
          : null,
      ]),
      el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("dashboard.title", locale)),
      el("p", { class: "text-sm text-[var(--text-2)] max-w-2xl" }, t("dashboard.subtitle", locale)),
    ]),
  );

  root.appendChild(renderNotice("Preliminary Reasoning Scope", t("app.disclaimer", locale), "amber"));

  const statsSlot = el("div", {}, renderLoading(t("common.loading", locale)));
  root.appendChild(statsSlot);

  // Quick workflow cards
  root.appendChild(
    el("div", { class: "grid md:grid-cols-3 gap-4" }, [
      quickAction("stethoscope", "Start Expert Consultation", "Material, technology, test-report and failure investigations using CLIPS.", "#/app/consultation"),
      quickAction("git-branch", "Start Knowledge Acquisition", "Transform statements into structured, reviewed candidate rules.", "#/app/acquisition"),
      quickAction("microscope", "Open Inference Laboratory", "Inspect working memory, conflict sets, and rule firings.", "#/app/inference"),
    ]),
  );

  // Recent sessions + Knowledge breakdown
  const bottomGrid = el("div", { class: "grid lg:grid-cols-3 gap-6" });
  const recentCard = el("div", { class: "card lg:col-span-2" }, [
    el("div", { class: "px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between" }, [
      el("h2", { class: "font-display text-base font-medium" }, t("dashboard.recentConsultations", locale)),
      el("a", { href: "#/app/consultation", class: "font-mono text-xs text-[var(--bronze)] hover:underline" }, "Open Consultation →"),
    ]),
    el(
      "div",
      { class: "p-4" },
      store.consultSessions.length === 0
        ? renderEmpty(t("dashboard.noSessions", locale))
        : el(
            "div",
            { class: "space-y-2" },
            store.consultSessions.slice(0, 5).map((s) =>
              el(
                "a",
                {
                  href: `#/app/consultation?id=${encodeURIComponent(s.id)}`,
                  class:
                    "flex items-center justify-between gap-3 p-3 rounded border border-[var(--border)] hover:border-[var(--bronze)] transition",
                },
                [
                  el("div", { class: "min-w-0" }, [
                    el("div", { class: "text-sm font-medium capitalize truncate" }, s.label),
                    el("div", { class: "font-mono text-[11px] text-[var(--text-3)] truncate" }, s.id),
                  ]),
                  el("i", { "data-lucide": "arrow-right", class: "w-4 h-4 text-[var(--text-3)] shrink-0" }),
                ],
              ),
            ),
          ),
    ),
  ]);

  const distCard = el("div", { class: "card" }, [
    el("div", { class: "px-5 py-3.5 border-b border-[var(--border)]" }, [
      el("h2", { class: "font-display text-base font-medium" }, "Knowledge Distribution"),
    ]),
    el("div", { id: "kbDistSlot", class: "p-4 text-xs text-[var(--text-2)]" }, "Loading distribution..."),
  ]);

  bottomGrid.appendChild(recentCard);
  bottomGrid.appendChild(distCard);
  root.appendChild(bottomGrid);
  refreshIcons(root);

  try {
    const [info, rules, knowledge, sources, versions] = await Promise.all([
      apiClient.getSystemInfo(),
      apiClient.listAllRules(),
      apiClient.listAllKnowledge(),
      apiClient.listAllSources(),
      apiClient.listAllVersions(),
    ]);

    statsSlot.innerHTML = "";
    statsSlot.appendChild(
      el("div", { class: "grid grid-cols-2 lg:grid-cols-4 gap-4" }, [
        statCard("file-code-2", t("dashboard.loadedRules", locale), String(rules.length), "CLIPS productions"),
        statCard("database", t("dashboard.knowledgeRecords", locale), String(knowledge.length), "Indexed records"),
        statCard("book-marked", t("dashboard.registeredSources", locale), String(sources.length), "Provenance registry"),
        statCard("git-branch", t("dashboard.activeVersion", locale), `v${info.version}`, `${versions.length} snapshot(s)`),
      ]),
    );

    const counts = new Map();
    for (const r of knowledge) {
      counts.set(r.category, (counts.get(r.category) || 0) + 1);
    }
    const distSlot = distCard.querySelector("#kbDistSlot");
    if (distSlot) {
      distSlot.innerHTML = "";
      for (const [cat, count] of Array.from(counts.entries()).sort()) {
        distSlot.appendChild(
          el("div", { class: "flex items-center justify-between py-1.5 border-b border-[var(--border)] last:border-0" }, [
            el("span", { class: "capitalize" }, cat),
            el("span", { class: "font-mono text-[var(--bronze)]" }, String(count)),
          ]),
        );
      }
    }
    refreshIcons(root);
  } catch (err) {
    statsSlot.innerHTML = "";
    statsSlot.appendChild(
      renderError("Backend Connection Unavailable", formatApiError(err), () => renderDashboardPage(container)),
    );
  }
}

function statCard(icon, label, value, sub) {
  return el("div", { class: "card p-4" }, [
    el("div", { class: "flex items-start justify-between mb-3" }, [
      el("div", { class: "w-8 h-8 border border-[var(--border)] rounded-sm flex items-center justify-center" }, [
        el("i", { "data-lucide": icon, class: "w-4 h-4 text-[var(--bronze)]" }),
      ]),
      el("span", { class: "font-mono text-[11px] text-[var(--text-3)]" }, sub),
    ]),
    el("div", { class: "font-display text-2xl font-medium" }, value),
    el("div", { class: "font-mono text-[11px] uppercase tracking-wider text-[var(--text-3)] mt-1" }, label),
  ]);
}

function quickAction(icon, title, desc, href) {
  return el(
    "a",
    {
      href,
      class: "card p-5 block group hover:border-[var(--bronze)] transition",
    },
    [
      el("div", { class: "flex items-center justify-between mb-3" }, [
        el("i", { "data-lucide": icon, class: "w-4 h-4 text-[var(--bronze)]" }),
        el("i", { "data-lucide": "arrow-right", class: "w-4 h-4 text-[var(--text-3)] group-hover:text-[var(--bronze)] transition" }),
      ]),
      el("div", { class: "font-display text-base font-medium mb-1" }, title),
      el("p", { class: "text-xs text-[var(--text-2)] leading-relaxed" }, desc),
    ],
  );
}

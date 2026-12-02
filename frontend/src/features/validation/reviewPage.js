import { store } from "@/app/store.js";
import { openConfirmModal } from "@/components/dialogs/modal.js";
import { renderFindingCard } from "@/components/feedback/findingCard.js";
import { renderEmpty, renderError, renderLoading, renderNotice } from "@/components/feedback/states.js";
import { toast } from "@/components/feedback/toast.js";
import { refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { apiClient, formatApiError } from "@/services/apiClient.js";
import { SOURCE_USES } from "@/utils/domain.js";
import { el, stateBadgeClass } from "@/utils/dom.js";

export async function renderReviewPage(container) {
  const locale = store.locale;
  container.innerHTML = "";
  const root = el("div", { class: "space-y-6 page-enter" });
  container.appendChild(root);

  root.appendChild(
    el("div", { class: "space-y-1.5" }, [
      el("h1", { class: "wordmark text-3xl md:text-4xl" }, t("review.title", locale)),
      el("p", { class: "text-sm text-[var(--text-2)]" }, t("review.subtitle", locale)),
    ]),
  );

  // Admin Key session form
  const keyInput = el("input", {
    type: "password",
    class: "input font-mono text-xs !w-72",
    placeholder: "Enter KO14_ADMIN_KEY",
    value: store.adminKey,
    "aria-label": "Administrator Key",
  });

  root.appendChild(
    el("div", { class: "card p-5 space-y-3" }, [
      el("div", { class: "flex items-center gap-2 font-display text-base font-medium" }, [
        el("i", { "data-lucide": "key-round", class: "w-4 h-4 text-[var(--bronze)]" }),
        t("review.adminKeyLabel", locale),
      ]),
      el("p", { class: "text-xs text-[var(--text-3)]" }, "Stored in browser sessionStorage only. Never embedded in build bundles."),
      el(
        "form",
        {
          class: "flex flex-wrap items-center gap-2",
          onsubmit: (e) => {
            e.preventDefault();
            store.setAdminKey(keyInput.value);
            toast("Session administrator key updated", "info");
            renderReviewPage(container);
          },
        },
        [
          keyInput,
          el("button", { type: "submit", class: "btn btn-primary !py-1.5 text-xs" }, "Set Session Key"),
          store.adminKey
            ? el(
                "button",
                {
                  type: "button",
                  class: "btn btn-ghost !py-1.5 text-xs",
                  onclick: () => {
                    store.setAdminKey("");
                    renderReviewPage(container);
                  },
                },
                "Clear Key",
              )
            : null,
        ],
      ),
    ]),
  );

  const queueSlot = el("div", { class: "space-y-3" });
  const sourceReviewSlot = el("div", { class: "space-y-3" });
  const versionsSlot = el("div", { class: "space-y-3" });
  root.appendChild(queueSlot);
  root.appendChild(sourceReviewSlot);
  root.appendChild(versionsSlot);
  refreshIcons(root);

  // Load queue if adminKey present
  if (!store.adminKey) {
    queueSlot.appendChild(
      renderNotice("Administrator Key Required", "Enter the configured X-Admin-Key above to view and act on submitted review candidates.", "amber"),
    );
  } else {
    queueSlot.appendChild(renderLoading("Loading review queue..."));
    try {
      const queue = await apiClient.listReviewCandidates(0, 50, { adminKey: store.adminKey });
      queueSlot.innerHTML = "";
      queueSlot.appendChild(el("h2", { class: "font-display text-lg font-medium" }, `Submitted Candidate Queue (${queue.length})`));
      if (queue.length === 0) {
        queueSlot.appendChild(renderEmpty("Review queue is empty", "No candidates are awaiting review."));
      } else {
        queue.forEach((item) => {
          queueSlot.appendChild(
            el("div", { class: "card p-5 space-y-3 text-xs" }, [
              el("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [
                el("div", { class: "flex flex-wrap items-center gap-2" }, [
                  el("span", { class: "font-mono text-sm font-semibold text-[var(--bronze)]" }, item.id),
                  el("span", { class: `badge ${stateBadgeClass(item.status)}` }, item.status),
                  el("span", { class: `badge ${item.candidate.scope === "synthetic-demo" ? "badge-amber" : ""}` }, item.candidate.scope || "normal"),
                ]),
                el("div", { class: "flex gap-2" }, [
                  el(
                    "button",
                    {
                      type: "button",
                      class: "btn btn-primary !py-1.5 text-xs",
                      onclick: () => {
                        openConfirmModal({
                          title: "Confirm Rule Activation",
                          description: "Approving compiles the candidate into CLIPS, runs activation regression checks, and publishes a new knowledge version.",
                          requireReason: true,
                          confirmLabel: t("review.approve", locale),
                          onConfirm: async (reason) => {
                            try {
                              await apiClient.approveCandidate(item.id, { reason }, { adminKey: store.adminKey });
                              toast(`Candidate ${item.id} approved and activated`, "success");
                              await renderReviewPage(container);
                            } catch (err) {
                              toast(formatApiError(err), "error");
                              throw err;
                            }
                          },
                        });
                      },
                    },
                    [el("i", { "data-lucide": "check", class: "w-3.5 h-3.5" }), t("review.approve", locale)],
                  ),
                  el(
                    "button",
                    {
                      type: "button",
                      class: "btn btn-danger !py-1.5 text-xs",
                      onclick: () => {
                        openConfirmModal({
                          title: "Confirm Candidate Rejection",
                          description: "Rejecting records your decision and leaves the active knowledge version unchanged.",
                          requireReason: true,
                          confirmLabel: t("review.reject", locale),
                          confirmClass: "btn-danger",
                          onConfirm: async (reason) => {
                            try {
                              await apiClient.rejectCandidate(item.id, { reason }, { adminKey: store.adminKey });
                              toast(`Candidate ${item.id} rejected`, "info");
                              await renderReviewPage(container);
                            } catch (err) {
                              toast(formatApiError(err), "error");
                              throw err;
                            }
                          },
                        });
                      },
                    },
                    [el("i", { "data-lucide": "x", class: "w-3.5 h-3.5" }), t("review.reject", locale)],
                  ),
                ]),
              ]),
              el("p", { class: "text-sm text-[var(--text)]" }, item.candidate.statement),
              el("div", { class: "font-mono text-[var(--text-2)]" }, `Conditions: ${JSON.stringify(item.candidate.conditions || {})} · Conclusion: ${item.candidate.conclusion || "none"}`),
              ...(item.result.findings || []).map((f) => renderFindingCard(f)),
            ]),
          );
        });
      }
      refreshIcons(queueSlot);
    } catch (err) {
      queueSlot.innerHTML = "";
      queueSlot.appendChild(renderError("Could not load review queue", formatApiError(err)));
    }
  }

  // Phase 2: Versioned Source Eligibility Review
  if (store.adminKey) {
    const sId = el("input", { class: "input font-mono text-xs", placeholder: "REF-NEW-001", required: true });
    const sTitle = el("input", { class: "input text-xs", placeholder: "Bibliographic title", required: true });
    const sAuthor = el("input", { class: "input text-xs", placeholder: "Author(s)", required: true });
    const sYear = el("input", { type: "number", class: "input text-xs", placeholder: "2024" });
    const sUrl = el("input", { type: "url", class: "input text-xs", placeholder: "https://...", required: true });
    const sSection = el("input", { class: "input text-xs", placeholder: "Section / page locator", required: true });
    const sAccess = el("input", { class: "input text-xs", placeholder: "Full text / Abstract", required: true });
    const sUse = el("select", { class: "select text-xs" }, SOURCE_USES.map((u) => el("option", { value: u }, u)));
    const sSummary = el("input", { class: "input text-xs", placeholder: "Passage summary", required: true });
    const sLimit = el("input", { class: "input text-xs", placeholder: "Source limitation", required: true });
    const lookupSourceId = el("input", { class: "input font-mono text-xs !w-52", placeholder: "REF-..." });
    const lookupResult = el("div");

    const renderSourceReviewCard = (sr) => {
      lookupResult.innerHTML = "";
      lookupResult.appendChild(
        el("div", { class: "card p-4 space-y-2 text-xs border-[var(--bronze)]" }, [
          el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
            el("div", { class: "flex items-center gap-2" }, [
              el("span", { class: "font-mono font-semibold text-[var(--bronze)]" }, sr.source.id),
              el("span", { class: `badge ${stateBadgeClass(sr.status)}` }, sr.status),
              el("span", { class: "badge" }, sr.use),
            ]),
            sr.status === "pending"
              ? el("div", { class: "flex gap-2" }, [
                  el("button", {
                    type: "button",
                    class: "btn btn-primary !py-1 text-xs",
                    onclick: () => openConfirmModal({
                      title: `Approve Source ${sr.source.id}`,
                      description: "Approving grants eligibility for this REF- source in a new knowledge version.",
                      requireReason: true,
                      onConfirm: async (reason) => {
                        const updated = await apiClient.approveSource(sr.source.id, { reason }, { adminKey: store.adminKey });
                        toast(`Source ${sr.source.id} approved`, "success");
                        renderSourceReviewCard(updated);
                        await renderReviewPage(container);
                      },
                    }),
                  }, "Approve Source"),
                  el("button", {
                    type: "button",
                    class: "btn btn-danger !py-1 text-xs",
                    onclick: () => openConfirmModal({
                      title: `Reject Source ${sr.source.id}`,
                      description: "Rejecting denies eligibility for this source proposal.",
                      requireReason: true,
                      confirmClass: "btn-danger",
                      onConfirm: async (reason) => {
                        const updated = await apiClient.rejectSource(sr.source.id, { reason }, { adminKey: store.adminKey });
                        toast(`Source ${sr.source.id} rejected`, "info");
                        renderSourceReviewCard(updated);
                      },
                    }),
                  }, "Reject Source"),
                ])
              : null,
          ]),
          el("div", { class: "font-medium" }, `${sr.source.title} — ${sr.source.author}`),
          el("div", { class: "text-[var(--text-2)]" }, sr.passage_summary),
          sr.reason ? el("div", { class: "text-[var(--text-3)]" }, `Decision: ${sr.reason}`) : null,
        ]),
      );
    };

    sourceReviewSlot.appendChild(el("h2", { class: "font-display text-lg font-medium pt-2" }, "Versioned Source Eligibility Review"));
    sourceReviewSlot.appendChild(
      el("div", { class: "card p-5 space-y-4 text-xs" }, [
        el("form", {
          class: "flex flex-wrap items-center gap-2",
          onsubmit: async (e) => {
            e.preventDefault();
            if (!lookupSourceId.value.trim()) return;
            try {
              const sr = await apiClient.getSourceReview(lookupSourceId.value.trim(), { adminKey: store.adminKey });
              renderSourceReviewCard(sr);
            } catch (err) {
              lookupResult.innerHTML = "";
              lookupResult.appendChild(renderError("Lookup failed", formatApiError(err)));
            }
          },
        }, [lookupSourceId, el("button", { type: "submit", class: "btn !py-1.5 text-xs" }, "Inspect Source Proposal")]),
        lookupResult,
        el("details", { class: "border border-[var(--border)] rounded-sm" }, [
          el("summary", { class: "px-3 py-2 font-mono cursor-pointer hover:bg-[var(--surface-2)]" }, "Register New REF- Source Proposal"),
          el("form", {
            class: "p-3 grid sm:grid-cols-2 gap-2.5 border-t border-[var(--border)]",
            onsubmit: async (e) => {
              e.preventDefault();
              try {
                const created = await apiClient.registerSource({
                  source: {
                    id: sId.value.trim(),
                    title: sTitle.value.trim(),
                    author: sAuthor.value.trim(),
                    year: sYear.value ? Number(sYear.value) : null,
                    url: sUrl.value.trim(),
                    access: sAccess.value.trim(),
                    section: sSection.value.trim(),
                  },
                  use: sUse.value,
                  passage_summary: sSummary.value.trim(),
                  limitation: sLimit.value.trim(),
                }, { adminKey: store.adminKey });
                toast(`Registered ${created.source.id}`, "success");
                renderSourceReviewCard(created);
              } catch (err) {
                toast(formatApiError(err), "error");
              }
            },
          }, [sId, sTitle, sAuthor, sYear, sUrl, sSection, sAccess, sUse, sSummary, sLimit, el("button", { type: "submit", class: "btn btn-primary !py-1.5 text-xs sm:col-span-2" }, "Submit Source Proposal")]),
        ]),
      ]),
    );
  }

  // Load Version History
  versionsSlot.appendChild(renderLoading("Loading knowledge version history..."));
  try {
    const versions = await apiClient.listAllVersions();
    versionsSlot.innerHTML = "";
    versionsSlot.appendChild(el("h2", { class: "font-display text-lg font-medium pt-2" }, `Knowledge Version History (${versions.length})`));
    versions.forEach((v) => {
      const entryKeys = Object.keys(v.entries || {});
      versionsSlot.appendChild(
        el("div", { class: "card p-4 space-y-2 text-xs" }, [
          el("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
            el("div", { class: "flex flex-wrap items-center gap-2" }, [
              el("span", { class: "badge badge-bronze" }, `Version v${v.id}`),
              v.release ? el("span", { class: "badge badge-blue" }, `Release ${v.release}`) : null,
              v.parent !== null ? el("span", { class: "badge" }, `Parent v${v.parent}`) : null,
              el("span", { class: "font-medium" }, v.reason),
            ]),
            store.adminKey
              ? el(
                  "button",
                  {
                    type: "button",
                    class: "btn !py-1 !px-2.5 text-xs",
                    onclick: () => {
                      openConfirmModal({
                        title: `Confirm Rollback to v${v.id}`,
                        description: "Rolling back creates a new head version containing the selected historical snapshot.",
                        requireReason: true,
                        confirmLabel: `${t("review.rollback", locale)} to v${v.id}`,
                        onConfirm: async (reason) => {
                          try {
                            const next = await apiClient.rollbackVersion(v.id, { reason }, { adminKey: store.adminKey });
                            toast(`Rolled back to new head v${next.id}`, "success");
                            await renderReviewPage(container);
                          } catch (err) {
                            toast(formatApiError(err), "error");
                            throw err;
                          }
                        },
                      });
                    },
                  },
                  [el("i", { "data-lucide": "rotate-ccw", class: "w-3 h-3" }), `Rollback to v${v.id}`],
                )
              : null,
          ]),
          entryKeys.length === 0
            ? el("div", { class: "text-[var(--text-3)]" }, "Baseline release (0 dynamic extensions).")
            : el(
                "div",
                { class: "space-y-1 pt-1" },
                entryKeys.map((k) =>
                  el("div", { class: "flex items-center justify-between gap-2 p-2 rounded border border-[var(--border)] bg-[var(--surface-2)]" }, [
                    el("span", {}, [el("strong", { class: "font-mono text-[var(--bronze)]" }, `EXT-${k}`), ` — ${v.entries[k]?.statement || ""}`]),
                    el("a", { href: `#/app/rules?id=${encodeURIComponent(`EXT-${k}`)}`, class: "font-mono text-[var(--bronze)] hover:underline shrink-0" }, "Inspect Rule"),
                  ]),
                ),
              ),
        ]),
      );
    });
    refreshIcons(versionsSlot);
  } catch (err) {
    versionsSlot.innerHTML = "";
    versionsSlot.appendChild(renderError("Could not load version history", formatApiError(err)));
  }
}

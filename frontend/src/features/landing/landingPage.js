import { initLandingMotion } from "@/animations/gsapController.js";
import { store } from "@/app/store.js";
import { ko14LogoSvg, refreshIcons } from "@/components/layout/icons.js";
import { t } from "@/i18n/index.js";
import { el } from "@/utils/dom.js";
import { renderArchDiagram, renderHeroGraph } from "@/visualizations/landingGraphs.js";

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function renderLandingPage(mount) {
  const locale = store.locale;
  const siClass = locale === "si" ? "si" : "";

  const heroVizBox = el("div", {
    id: "heroGraph",
    class: "w-full overflow-x-auto",
    style: "min-height:320px;",
  });
  const archBox = el("div", {
    id: "archDiagram",
    class: "w-full overflow-x-auto",
    style: "min-height:340px;",
  });

  const page = el("div", { id: "landing", class: `min-h-screen ${siClass}` }, [
    // Fixed Header
    el(
      "header",
      {
        class:
          "fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-[var(--bg)]/80 border-b border-[var(--border)]",
      },
      [
        el(
          "div",
          {
            class:
              "max-w-[1400px] mx-auto px-5 lg:px-10 h-16 flex items-center justify-between gap-4",
          },
          [
            el("a", { href: "#/", class: "flex items-center gap-3 group" }, [
              ko14LogoSvg(28),
              el("div", { class: "flex items-baseline gap-1.5" }, [
                el(
                  "span",
                  { class: "font-display font-medium text-xl tracking-tightest" },
                  "KO14",
                ),
                el(
                  "span",
                  {
                    class:
                      "font-mono text-[0.65rem] text-[var(--text-3)] tracking-widest hidden sm:inline",
                  },
                  store.systemInfo ? `/ v${store.systemInfo.version}` : "/ CLIPS",
                ),
              ]),
            ]),
            el(
              "nav",
              {
                class: "hidden md:flex items-center gap-7 text-sm text-[var(--text-2)]",
                "aria-label": "Landing sections",
              },
              [
                ...[
                  ["origin", t("landing.navOrigin", locale)],
                  ["problem", t("landing.navProblem", locale)],
                  ["solution", t("landing.navSolution", locale)],
                  ["method", t("landing.navMethod", locale)],
                  ["tech", t("landing.navTech", locale)],
                ].map(([id, label]) =>
                  el(
                    "button",
                    {
                      type: "button",
                      class:
                        "hover:text-[var(--text)] transition bg-transparent border-0 cursor-pointer",
                      onclick: () => scrollToSection(id),
                    },
                    label,
                  ),
                ),
              ],
            ),
            el("div", { class: "flex items-center gap-2" }, [
              el(
                "button",
                {
                  type: "button",
                  class: "btn btn-ghost !px-2.5 !py-2 font-mono text-xs uppercase",
                  "aria-label": "Toggle language",
                  onclick: () => store.toggleLocale(),
                },
                [
                  el("i", { "data-lucide": "languages", class: "w-4 h-4" }),
                  el("span", {}, locale),
                ],
              ),
              el(
                "button",
                {
                  type: "button",
                  class: "btn btn-ghost !p-2",
                  "aria-label": "Toggle color theme",
                  onclick: () => store.toggleTheme(),
                },
                el("i", {
                  "data-lucide": store.theme === "dark" ? "sun" : "moon",
                  class: "w-4 h-4",
                }),
              ),
              el("a", { href: "#/app", class: "btn btn-primary" }, [
                el("span", {}, t("landing.enterWorkspace", locale)),
                el("i", { "data-lucide": "arrow-right", class: "w-3.5 h-3.5" }),
              ]),
            ]),
          ],
        ),
      ],
    ),

    // Hero Section
    el("section", { class: "relative min-h-screen pt-28 pb-20 overflow-hidden" }, [
      el("div", { class: "absolute inset-0 tech-grid opacity-40" }),
      el("div", {
        class: "orb",
        style:
          "width:560px;height:560px;background:var(--bronze);top:-180px;right:-100px;",
      }),
      el("div", {
        class: "orb",
        style:
          "width:380px;height:380px;background:#6B88A8;bottom:-100px;left:-100px;opacity:0.18;",
      }),

      el("div", { class: "relative max-w-[1400px] mx-auto px-5 lg:px-10" }, [
        el(
          "div",
          { class: "flex flex-wrap items-center gap-3 mb-10 hero-meta opacity-0" },
          [
            el("span", { class: "badge badge-bronze" }, [
              el("span", { class: "w-1.5 h-1.5 rounded-full bg-[var(--bronze)]" }),
              "KO14 / SIT 01 · CLIPS 6.41",
            ]),
            el(
              "span",
              { class: "font-mono text-xs text-[var(--text-3)]" },
              "DEHIGAHA-ALA-KANDA · ALAKOLAVAVA",
            ),
          ],
        ),

        el("h1", { class: "wordmark text-[clamp(2.5rem,7.5vw,7.5rem)] mb-8" }, [
          el(
            "span",
            { class: "block hero-line overflow-hidden" },
            el("span", { class: "inline-block" }, t("landing.heroLine1", locale)),
          ),
          el(
            "span",
            { class: "block hero-line overflow-hidden text-[var(--bronze)]" },
            el("span", { class: "inline-block" }, t("landing.heroLine2", locale)),
          ),
          el(
            "span",
            { class: "block hero-line overflow-hidden" },
            el("span", { class: "inline-block" }, t("landing.heroLine3", locale)),
          ),
        ]),

        el("div", { class: "grid lg:grid-cols-12 gap-8 items-end" }, [
          el("div", { class: "lg:col-span-6 hero-sub opacity-0" }, [
            el(
              "p",
              {
                class:
                  "text-base md:text-lg text-[var(--text-2)] leading-relaxed max-w-xl",
              },
              t("landing.heroSub", locale),
            ),
          ]),
          el(
            "div",
            {
              class: "lg:col-span-6 flex flex-wrap items-center gap-3 hero-cta opacity-0",
            },
            [
              el("a", { href: "#/app/consultation", class: "btn btn-primary" }, [
                el("i", { "data-lucide": "stethoscope", class: "w-4 h-4" }),
                t("landing.startConsult", locale),
              ]),
              el("a", { href: "#/app/methodology", class: "btn" }, [
                el("i", { "data-lucide": "network", class: "w-4 h-4" }),
                t("landing.exploreArch", locale),
              ]),
              el(
                "button",
                {
                  type: "button",
                  class: "btn btn-ghost",
                  onclick: () => scrollToSection("origin"),
                },
                [
                  el("i", { "data-lucide": "book-open", class: "w-4 h-4" }),
                  t("landing.readOrigin", locale),
                ],
              ),
            ],
          ),
        ]),

        el("div", { class: "mt-16 hero-viz opacity-0" }, [
          el("div", { class: "card p-5 relative overflow-hidden" }, [
            el("div", { class: "flex items-center justify-between mb-4" }, [
              el("div", { class: "flex items-center gap-2.5" }, [
                el("span", { class: "status-led" }),
                el(
                  "span",
                  {
                    class:
                      "font-mono text-xs tracking-widest text-[var(--text-3)] uppercase",
                  },
                  "Knowledge Flow · Symbolic Architecture",
                ),
              ]),
              el(
                "span",
                { class: "font-mono text-xs text-[var(--text-3)]" },
                "7 NODES · 7 EDGES",
              ),
            ]),
            heroVizBox,
          ]),
        ]),

        el(
          "div",
          {
            class:
              "mt-12 flex items-center justify-center gap-3 text-[var(--text-3)] text-xs font-mono tracking-widest hero-scroll opacity-0",
          },
          [
            el("span", {}, "SCROLL"),
            el("div", { class: "w-8 h-px bg-[var(--border)]" }),
            el("i", { "data-lucide": "arrow-down", class: "w-3 h-3" }),
          ],
        ),
      ]),
    ]),

    // Origin Section
    el("section", { id: "origin", class: "py-24 border-t border-[var(--border)]" }, [
      el(
        "div",
        { class: "max-w-[1400px] mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-10" },
        [
          el("div", { class: "lg:col-span-4 space-y-5" }, [
            el("div", { class: "hr-label" }, el("span", {}, "01 / Origin")),
            el(
              "h2",
              { class: "wordmark text-4xl md:text-5xl reveal-text" },
              "Dehigaha-ala-kanda.",
            ),
            el(
              "p",
              { class: "text-[var(--text-2)] text-sm leading-relaxed reveal-text" },
              "KO14 derives from the archaeological site identifier KO14 / SIT 01 near Alakolavava, documented in Sri Lankan archaeometallurgical literature (Solangaarachchi, 2011; Juleff et al.). Historical records establish vocabulary and cultural context, kept distinct from contemporary engineering rules.",
            ),
            el(
              "a",
              { href: "#/app/methodology", class: "bronze-link text-sm inline-block" },
              "Read full methodology →",
            ),
          ]),
          el("div", { class: "lg:col-span-8 space-y-6" }, [
            originCard(
              "mountain",
              "Archaeological Context",
              "Site KO14 / SIT 01",
              "Documented in regional surveys of dry-zone iron production. KO14 draws inspiration from this heritage without claiming to replicate ancient smelting furnaces.",
            ),
            originCard(
              "flame",
              "Literature-Derived Domain Vocabulary",
              "Historical Terminology",
              "Traditional implement names (such as udalu / mammoty and achari) come from registered historical sources like Coomaraswamy (1908), clearly separated from practitioner validation.",
            ),
            originCard(
              "cpu",
              "Inspectable Symbolic Reasoning",
              "CLIPS & Provenance",
              "Contemporary assessment rules are grounded in materials-science references (OpenStax Chemistry & Physics) and conservative inspection policies.",
            ),
          ]),
        ],
      ),
    ]),

    // Problem Section
    el(
      "section",
      {
        id: "problem",
        class: "py-24 bg-[var(--surface)] border-y border-[var(--border)]",
      },
      [
        el("div", { class: "max-w-[1400px] mx-auto px-5 lg:px-10" }, [
          el("div", { class: "hr-label mb-6" }, el("span", {}, "02 / The Problem")),
          el(
            "h2",
            { class: "wordmark text-4xl md:text-5xl mb-12 max-w-4xl reveal-text" },
            [
              "Experiential knowledge is fragile. ",
              el("span", { class: "text-[var(--bronze)]" }, "Structuring it is harder."),
            ],
          ),
          el(
            "div",
            { class: "grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)]" },
            [
              problemCell(
                "01",
                "Tacit knowledge fragility",
                "Traditional craft knowledge lives in practice and narrative records that are not directly executable.",
              ),
              problemCell(
                "02",
                "Vocabulary & epistemic separation",
                "Historical accounts and modern engineering standards require distinct provenance and review states.",
              ),
              problemCell(
                "03",
                "Explainability requirement",
                "Every preliminary conclusion must trace back to fired rules, observations, and registered sources.",
              ),
              problemCell(
                "04",
                "Incomplete & conflicting reports",
                "Real-world tool reports arrive partial or contradictory; the system must ask targeted clarifying questions.",
              ),
              problemCell(
                "05",
                "Controlled knowledge growth",
                "New candidate rules require completeness screening, conflict checks, and explicit reviewer authorization.",
              ),
              problemCell(
                "06",
                "Safe compilation boundary",
                "Free-text statements must never enter executable CLIPS syntax directly.",
              ),
            ],
          ),
        ]),
      ],
    ),

    // Solution Section
    el("section", { id: "solution", class: "py-24" }, [
      el("div", { class: "max-w-[1400px] mx-auto px-5 lg:px-10" }, [
        el("div", { class: "hr-label mb-6" }, el("span", {}, "03 / The Solution")),
        el("h2", { class: "wordmark text-4xl md:text-5xl mb-10 reveal-text" }, [
          "Two modes. ",
          el("span", { class: "text-[var(--bronze)]" }, "One reasoning core."),
        ]),
        el("div", { class: "grid lg:grid-cols-2 gap-6 mb-10" }, [
          el("div", { class: "card p-7 reveal-card space-y-4" }, [
            el("div", { class: "flex items-center justify-between" }, [
              el(
                "span",
                { class: "font-display text-lg" },
                "Mode A · Expert Consultation",
              ),
              el("span", { class: "badge badge-bronze" }, "ACTIVE"),
            ]),
            el(
              "p",
              { class: "text-sm text-[var(--text-2)] leading-relaxed" },
              "Preliminary evidence assessment for ordinary hand implements (mammoty, hoe, trowel) using CLIPS-selected questions and competing hypotheses.",
            ),
            el(
              "a",
              { href: "#/app/consultation", class: "bronze-link text-sm inline-block" },
              "Launch consultation workspace →",
            ),
          ]),
          el("div", { class: "card p-7 reveal-card space-y-4" }, [
            el("div", { class: "flex items-center justify-between" }, [
              el(
                "span",
                { class: "font-display text-lg" },
                "Mode B · Knowledge Acquisition",
              ),
              el("span", { class: "badge badge-emerald" }, "ACTIVE"),
            ]),
            el(
              "p",
              { class: "text-sm text-[var(--text-2)] leading-relaxed" },
              "Structured elicitation turning statements into reviewed evidence-request rules through completeness checks and a restricted compiler.",
            ),
            el(
              "a",
              { href: "#/app/acquisition", class: "bronze-link text-sm inline-block" },
              "Open acquisition studio →",
            ),
          ]),
        ]),
        el("div", { class: "card p-6 reveal-card" }, [
          el("div", { class: "flex items-center justify-between mb-4" }, [
            el(
              "span",
              {
                class: "font-mono text-xs tracking-widest text-[var(--text-3)] uppercase",
              },
              "System Architecture",
            ),
            el("span", { class: "badge" }, "5 LAYERS"),
          ]),
          archBox,
        ]),
      ]),
    ]),

    // Method Section
    el(
      "section",
      {
        id: "method",
        class: "py-24 bg-[var(--surface)] border-y border-[var(--border)]",
      },
      [
        el("div", { class: "max-w-[1400px] mx-auto px-5 lg:px-10" }, [
          el(
            "div",
            { class: "hr-label mb-6" },
            el("span", {}, "04 / Reasoning Methodology"),
          ),
          el("h2", { class: "wordmark text-4xl md:text-5xl mb-12 reveal-text" }, [
            "Forward chaining. ",
            el("span", { class: "text-[var(--bronze)]" }, "Cover-and-differentiate."),
          ]),
          el("div", { class: "grid lg:grid-cols-2 gap-8" }, [
            el("div", { class: "reveal-card" }, [
              el(
                "div",
                {
                  class:
                    "font-mono text-xs tracking-widest text-[var(--text-3)] uppercase mb-3",
                },
                "Actual CLIPS Rule · DIA-DEFORM-001",
              ),
              el(
                "a",
                { class: "bronze-link", href: "#/app/rules?id=DIA-DEFORM-001" },
                "Inspect the actual deformation rule →",
              ),
            ]),
            el("div", { class: "reveal-card space-y-3" }, [
              el(
                "div",
                {
                  class:
                    "font-mono text-xs tracking-widest text-[var(--text-3)] uppercase mb-3",
                },
                "Actual Conflict Resolution · CLIPSPy",
              ),
              strategyRow(
                "Salience ordering",
                "Higher-salience rules fire first (e.g., conflicting evidence 90, goal selection 60).",
                "PRIMARY",
              ),
              strategyRow(
                "BREADTH strategy",
                "At equal salience, CLIPS BREADTH favours older activations.",
                "TIE-BREAK",
              ),
              strategyRow(
                "Refraction & Bound",
                "Each activation fires once per unchanged basis; bounded at 128 steps.",
                "SAFETY",
              ),
              strategyRow(
                "Cover-and-differentiate",
                "MOLE-inspired hypothesis discrimination via targeted questions.",
                "STRATEGIC",
              ),
            ]),
          ]),
        ]),
      ],
    ),

    // Tech & CTA
    el("section", { id: "tech", class: "py-24" }, [
      el("div", { class: "max-w-[1400px] mx-auto px-5 lg:px-10 text-center space-y-8" }, [
        el("div", { class: "hr-label" }, el("span", {}, "05 / Enter the Workspace")),
        el("h2", { class: "wordmark text-4xl md:text-6xl" }, [
          "Inspect the reasoning. ",
          el("span", { class: "text-[var(--bronze)]" }, "Trace every conclusion."),
        ]),
        el(
          "p",
          { class: "text-[var(--text-2)] max-w-2xl mx-auto text-sm md:text-base" },
          t("app.disclaimer", locale),
        ),
        el("div", { class: "flex flex-wrap items-center justify-center gap-3" }, [
          el("a", { href: "#/app", class: "btn btn-primary" }, [
            el("i", { "data-lucide": "layout-dashboard", class: "w-4 h-4" }),
            t("landing.enterWorkspace", locale),
          ]),
          el("a", { href: "#/app/inference", class: "btn" }, [
            el("i", { "data-lucide": "microscope", class: "w-4 h-4" }),
            t("nav.inference", locale),
          ]),
        ]),
      ]),
    ]),

    // Footer
    el("footer", { class: "border-t border-[var(--border)] py-8" }, [
      el(
        "div",
        {
          class:
            "max-w-[1400px] mx-auto px-5 lg:px-10 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-3)] font-mono",
        },
        [
          el("span", {}, "KO14 · ACADEMIC RESEARCH PROJECT"),
          el("span", {}, "CLIPS 6.41 · FASTAPI · VANILLA ES6+"),
        ],
      ),
    ]),
  ]);

  mount.innerHTML = "";
  mount.appendChild(page);
  refreshIcons(page);
  renderHeroGraph(heroVizBox);
  renderArchDiagram(archBox);
  initLandingMotion(page);
}

function originCard(icon, k, title, text) {
  return el("div", { class: "card p-6 reveal-card flex items-start gap-5" }, [
    el(
      "div",
      {
        class:
          "w-11 h-11 flex items-center justify-center border border-[var(--border)] rounded-sm shrink-0",
      },
      [el("i", { "data-lucide": icon, class: "w-5 h-5 text-[var(--bronze)]" })],
    ),
    el("div", {}, [
      el(
        "div",
        {
          class: "font-mono text-xs tracking-widest text-[var(--text-3)] uppercase mb-1",
        },
        k,
      ),
      el("h3", { class: "font-display text-lg mb-2" }, title),
      el("p", { class: "text-sm text-[var(--text-2)] leading-relaxed" }, text),
    ]),
  ]);
}

function problemCell(num, title, desc) {
  return el("div", { class: "bg-[var(--surface)] p-7 reveal-card" }, [
    el("div", { class: "font-mono text-xs text-[var(--bronze)] mb-3" }, num),
    el("h3", { class: "font-display text-lg mb-2" }, title),
    el("p", { class: "text-sm text-[var(--text-2)] leading-relaxed" }, desc),
  ]);
}

function strategyRow(name, desc, badgeText) {
  return el(
    "div",
    {
      class:
        "flex items-center justify-between gap-3 p-3 border border-[var(--border)] rounded-sm bg-[var(--bg)]",
    },
    [
      el("div", {}, [
        el("div", { class: "font-mono text-xs text-[var(--text)]" }, name),
        el("div", { class: "text-xs text-[var(--text-3)]" }, desc),
      ]),
      el("span", { class: "badge badge-bronze shrink-0" }, badgeText),
    ],
  );
}

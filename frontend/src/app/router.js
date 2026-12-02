import { renderTechnicalPage } from "@/features/technical/technicalPage.js";
import { cleanupAnimations } from "@/animations/gsapController.js";
import { renderAppShell } from "@/components/layout/appShell.js";
import { renderAcquisitionPage } from "@/features/acquisition/acquisitionPage.js";
import { renderConsultationPage } from "@/features/consultation/consultationPage.js";
import { renderExplanationPage } from "@/features/consultation/explanationPage.js";
import { renderDashboardPage } from "@/features/dashboard/dashboardPage.js";
import { renderEvaluationPage } from "@/features/evaluation/evaluationPage.js";
import {
  cleanupInferencePlayback,
  renderInferencePage,
} from "@/features/inference/inferencePage.js";
import { renderKnowledgePage } from "@/features/knowledge/knowledgePage.js";
import { renderLandingPage } from "@/features/landing/landingPage.js";
import { renderMethodologyPage } from "@/features/methodology/methodologyPage.js";
import { renderReviewPage } from "@/features/validation/reviewPage.js";
import { renderRulesPage } from "@/features/rules/rulesPage.js";
import { renderSourcesPage } from "@/features/sources/sourcesPage.js";
import { t } from "@/i18n/index.js";
import { store } from "@/app/store.js";

const ROUTE_TITLES = {
  technical: "nav.consultation",
  dashboard: "nav.dashboard",
  consultation: "nav.consultation",
  explanation: "consultation.explanationReport",
  acquisition: "nav.acquisition",
  inference: "nav.inference",
  knowledge: "nav.knowledge",
  rules: "nav.rules",
  sources: "nav.sources",
  review: "nav.review",
  evaluation: "nav.evaluation",
  methodology: "nav.methodology",
};

export function parseHash(rawHash = location.hash) {
  const hash = rawHash || "#/";
  if (hash === "#" || hash === "#/" || hash === "") {
    return { mode: "landing", route: "landing", query: {} };
  }

  if (hash === "#/app" || hash === "#/app/") {
    return { mode: "app", route: "dashboard", query: {} };
  }

  if (hash.startsWith("#/app/")) {
    const rest = hash.slice("#/app/".length);
    const [pathPart, queryPart] = rest.split("?");
    const query = {};
    if (queryPart) {
      for (const [k, v] of new URLSearchParams(queryPart).entries()) {
        query[k] = v;
      }
    }

    const expMatch = pathPart.match(/^consultation\/([^/]+)\/explanation$/);
    if (expMatch) {
      return {
        mode: "app",
        route: "explanation",
        paramId: decodeURIComponent(expMatch[1]),
        query,
      };
    }

    const route = pathPart.split("/")[0] || "dashboard";
    if (route in ROUTE_TITLES) {
      return { mode: "app", route, query };
    }
    return { mode: "app", route: "not-found", query };
  }

  return { mode: "landing", route: "landing", query: {} };
}

export function renderRoute(mount) {
  cleanupAnimations();
  cleanupInferencePlayback();

  const parsed = parseHash();
  if (parsed.mode === "landing") {
    renderLandingPage(mount);
    return;
  }

  const labelKey = ROUTE_TITLES[parsed.route];
  const breadcrumb = labelKey ? t(labelKey, store.locale) : "Not Found";
  const contentEl = renderAppShell(mount, parsed.route, breadcrumb);

  switch (parsed.route) {
    case "technical":
      renderTechnicalPage(contentEl);
      break;
    case "dashboard":
      renderDashboardPage(contentEl);
      break;
    case "consultation":
      renderConsultationPage(contentEl, parsed.query);
      break;
    case "explanation":
      renderExplanationPage(contentEl, parsed.paramId);
      break;
    case "inference":
      renderInferencePage(contentEl, parsed.query);
      break;
    case "knowledge":
      renderKnowledgePage(contentEl);
      break;
    case "rules":
      renderRulesPage(contentEl, parsed.query);
      break;
    case "acquisition":
      renderAcquisitionPage(contentEl, parsed.query);
      break;
    case "review":
      renderReviewPage(contentEl);
      break;
    case "sources":
      renderSourcesPage(contentEl, parsed.query);
      break;
    case "evaluation":
      renderEvaluationPage(contentEl);
      break;
    case "methodology":
      renderMethodologyPage(contentEl);
      break;
    default:
      contentEl.innerHTML = `<div class="card p-8 text-center text-sm">Page not found. <a href="#/app" class="text-[var(--bronze)] underline">Return to Overview</a></div>`;
  }
}

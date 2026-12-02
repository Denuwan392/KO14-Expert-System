import * as d3 from "d3";
import { toast } from "@/components/feedback/toast.js";

/**
 * Renders a genuine fact-to-rule-to-fact reasoning graph using Phase 2
 * native CLIPS fact IDs (Step.basis, Step.produced, and Finding.fact_id).
 */
export function renderInferenceGraph(container, consultation, activeStepIndex = 0) {
  if (!container || !consultation) return null;
  container.innerHTML = "";

  const width = Math.max(container.clientWidth || 680, 520);
  const trace = consultation.result.trace || [];

  // Map native fact_id -> Finding metadata
  const factMeta = new Map();
  const allFindings = [
    ...(consultation.result.hypotheses || []).map((h) => ({ ...h, kind: "hypothesis" })),
    ...(consultation.result.classifications || []).map((c) => ({ ...c, kind: "classification" })),
    ...(consultation.result.recommendations || []).map((r) => ({ ...r, kind: "request" })),
    ...(consultation.result.questions || []).map((q) => ({ ...q, kind: "question" })),
    ...(consultation.result.explanations || []).map((e) => ({ ...e, kind: "evidence" })),
  ];
  for (const f of allFindings) {
    if (f.fact_id != null && !factMeta.has(f.fact_id)) {
      factMeta.set(f.fact_id, f);
    }
  }

  const hasNativeIds = trace.some(
    (s) => (s.basis && s.basis.length > 0) || (s.produced && s.produced.length > 0),
  );

  const obsNodes = Object.entries(consultation.case.observations || {}).map(([k, v]) => ({
    id: `obs:${k}`,
    type: "fact",
    label: `${k}=${v}`,
  }));

  const firedRules = Array.from(new Set(trace.map((s) => s.fired)));
  const activeStep = trace[activeStepIndex] || null;
  const activeRule = activeStep?.fired;
  const activeBasisSet = new Set(activeStep?.basis || []);
  const activeProducedSet = new Set(activeStep?.produced || []);

  // Build native premise & produced nodes when available
  const premiseFactIds = new Set();
  const producedFactIds = new Set();
  if (hasNativeIds) {
    for (const s of trace) {
      for (const id of s.produced || []) producedFactIds.add(id);
    }
    for (const s of trace) {
      for (const id of s.basis || []) {
        if (!producedFactIds.has(id)) premiseFactIds.add(id);
      }
    }
  }

  const leftNodes = hasNativeIds
    ? Array.from(premiseFactIds).map((fid) => {
        const meta = factMeta.get(fid);
        return {
          id: `fact:${fid}`,
          factId: fid,
          type: "fact",
          label: meta ? `${meta.code} (f-${fid})` : `f-${fid}`,
        };
      })
    : obsNodes;

  const rightNodes = hasNativeIds
    ? Array.from(producedFactIds).map((fid) => {
        const meta = factMeta.get(fid);
        return {
          id: `fact:${fid}`,
          factId: fid,
          type: meta ? meta.kind : "evidence",
          label: meta ? `${meta.code} (f-${fid})` : `f-${fid}`,
        };
      })
    : allFindings.slice(0, 12).map((item, idx) => ({
        id: `out:${item.kind}:${item.code}:${idx}`,
        type: item.kind,
        label: item.code,
        rule: item.rule,
        evidence: item.evidence || [],
      }));

  const maxRows = Math.max(leftNodes.length, firedRules.length, rightNodes.length, 2);
  const height = Math.max(400, maxRows * 52 + 60);

  const svg = d3
    .select(container)
    .append("svg")
    .attr("width", "100%")
    .attr("height", height)
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", "CLIPS Fact-to-Rule-to-Fact Reasoning Graph");

  const g = svg.append("g");

  svg
    .append("defs")
    .append("marker")
    .attr("id", "ko14-arrow")
    .attr("viewBox", "0 -5 10 10")
    .attr("refX", 20)
    .attr("refY", 0)
    .attr("markerWidth", 6)
    .attr("markerHeight", 6)
    .attr("orient", "auto")
    .append("path")
    .attr("d", "M0,-5L10,0L0,5")
    .attr("fill", "var(--border-strong)");

  const placeColumn = (items, x) => {
    const stepY = height / (items.length + 1);
    return items.map((item, idx) => ({ ...item, x, y: stepY * (idx + 1) }));
  };

  const nodes = [
    ...placeColumn(leftNodes, 105),
    ...placeColumn(
      firedRules.map((id) => ({ id: `rule:${id}`, type: "rule", label: id, ruleId: id })),
      width * 0.5,
    ),
    ...placeColumn(rightNodes, width - 125),
  ];

  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const links = [];

  if (hasNativeIds) {
    trace.forEach((step, idx) => {
      const rNode = nodeById.get(`rule:${step.fired}`);
      if (!rNode) return;
      const isStepActive = idx === activeStepIndex;
      for (const bid of step.basis || []) {
        const bNode = nodeById.get(`fact:${bid}`);
        if (bNode) {
          links.push({
            source: bNode,
            target: rNode,
            active: isStepActive && activeBasisSet.has(bid),
          });
        }
      }
      for (const pid of step.produced || []) {
        const pNode = nodeById.get(`fact:${pid}`);
        if (pNode) {
          links.push({
            source: rNode,
            target: pNode,
            active: isStepActive && activeProducedSet.has(pid),
          });
        }
      }
    });
  } else {
    for (const out of nodes.filter((n) => n.rule)) {
      const rNode = nodeById.get(`rule:${out.rule}`);
      if (rNode) {
        links.push({ source: rNode, target: out, active: rNode.ruleId === activeRule });
      }
    }
  }

  g.selectAll("line")
    .data(links)
    .enter()
    .append("line")
    .attr("x1", (d) => d.source.x)
    .attr("y1", (d) => d.source.y)
    .attr("x2", (d) => d.target.x)
    .attr("y2", (d) => d.target.y)
    .attr("stroke", (d) => (d.active ? "var(--bronze)" : "var(--border-strong)"))
    .attr("stroke-width", (d) => (d.active ? 2.2 : 1.1))
    .attr("opacity", (d) => (d.active ? 1 : 0.55))
    .attr("marker-end", "url(#ko14-arrow)");

  const colors = {
    fact: "var(--blue)",
    rule: "var(--bronze)",
    hypothesis: "var(--emerald)",
    classification: "var(--bronze-light)",
    request: "var(--amber)",
    question: "var(--slate)",
    evidence: "var(--emerald)",
  };

  const nodeG = g
    .selectAll(".k-node")
    .data(nodes)
    .enter()
    .append("g")
    .attr("transform", (d) => `translate(${d.x},${d.y})`)
    .attr("class", "k-node")
    .style("cursor", "pointer")
    .on("click", (_, d) => {
      if (d.type === "rule") {
        location.hash = `#/app/rules?id=${encodeURIComponent(d.ruleId)}`;
      } else {
        toast(`${d.type}: ${d.label}`, "info");
      }
    });

  nodeG
    .append("circle")
    .attr("r", (d) => (d.type === "rule" ? 17 : 13))
    .attr("fill", (d) => {
      if (d.type === "rule" && d.ruleId === activeRule) return "rgba(198,155,101,0.24)";
      if (d.factId != null && (activeBasisSet.has(d.factId) || activeProducedSet.has(d.factId))) {
        return "rgba(104,153,126,0.22)";
      }
      return "var(--surface)";
    })
    .attr("stroke", (d) => colors[d.type] || "var(--border)")
    .attr("stroke-width", (d) =>
      (d.type === "rule" && d.ruleId === activeRule) ||
      (d.factId != null && (activeBasisSet.has(d.factId) || activeProducedSet.has(d.factId)))
        ? 2.4
        : 1.3,
    );

  nodeG
    .append("text")
    .attr("text-anchor", "middle")
    .attr("dy", (d) => (d.type === "rule" ? -23 : 24))
    .attr("fill", "var(--text)")
    .attr("font-family", "JetBrains Mono, monospace")
    .attr("font-size", 10)
    .text((d) => d.label);

  const zoom = d3
    .zoom()
    .scaleExtent([0.5, 2.2])
    .on("zoom", (event) => g.attr("transform", event.transform));

  svg.call(zoom);

  return {
    reset: () => svg.transition().duration(300).call(zoom.transform, d3.zoomIdentity),
  };
}

import * as d3 from "d3";
import { toast } from "@/components/feedback/toast.js";

export function renderInferenceGraph(container, consultation, activeStepIndex = 0) {
  if (!container || !consultation) return null;
  container.innerHTML = "";

  const width = Math.max(container.clientWidth || 680, 480);
  const trace = consultation.result.trace || [];
  const firedRules = Array.from(new Set(trace.map((s) => s.fired)));
  const obsNodes = Object.entries(consultation.case.observations || {}).map(([k, v]) => ({
    id: `obs:${k}`,
    type: "fact",
    label: `${k}=${v}`,
  }));

  const outputItems = [
    ...(consultation.result.hypotheses || []).map((h) => ({ ...h, kind: "hypothesis" })),
    ...(consultation.result.recommendations || []).map((r) => ({ ...r, kind: "request" })),
    ...(consultation.result.questions || []).slice(0, 6).map((q) => ({ ...q, kind: "question" })),
  ];

  const maxRows = Math.max(obsNodes.length, firedRules.length, outputItems.length, 2);
  const height = Math.max(380, maxRows * 56 + 60);

  const svg = d3
    .select(container)
    .append("svg")
    .attr("width", "100%")
    .attr("height", height)
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", "CLIPS Reasoning Graph");

  const g = svg.append("g");

  svg
    .append("defs")
    .append("marker")
    .attr("id", "ko14-arrow")
    .attr("viewBox", "0 -5 10 10")
    .attr("refX", 22)
    .attr("refY", 0)
    .attr("markerWidth", 6)
    .attr("markerHeight", 6)
    .attr("orient", "auto")
    .append("path")
    .attr("d", "M0,-5L10,0L0,5")
    .attr("fill", "var(--border-strong)");

  const nodes = [];
  const placeColumn = (items, x) => {
    const stepY = height / (items.length + 1);
    return items.map((item, idx) => ({ ...item, x, y: stepY * (idx + 1) }));
  };

  nodes.push(...placeColumn(obsNodes, 95));
  nodes.push(
    ...placeColumn(
      firedRules.map((id) => ({ id: `rule:${id}`, type: "rule", label: id, ruleId: id })),
      width * 0.5,
    ),
  );
  nodes.push(
    ...placeColumn(
      outputItems.map((item, idx) => ({
        id: `out:${item.kind}:${item.code}:${idx}`,
        type: item.kind,
        label: item.code,
        rule: item.rule,
        evidence: item.evidence || [],
      })),
      width - 115,
    ),
  );

  const links = [];
  const activeRule = trace[activeStepIndex]?.fired;

  // Connect observations to outputs/rules via evidence matching
  for (const out of nodes.filter((n) => n.rule)) {
    const rNode = nodes.find((n) => n.id === `rule:${out.rule}`);
    if (rNode) {
      links.push({ source: rNode, target: out, active: rNode.ruleId === activeRule });
      for (const ev of out.evidence || []) {
        const key = String(ev).split("=")[0];
        const fNode = nodes.find((n) => n.id === `obs:${key}`);
        if (fNode) {
          links.push({ source: fNode, target: rNode, active: rNode.ruleId === activeRule });
        }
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
    .attr("stroke-width", (d) => (d.active ? 2 : 1.2))
    .attr("opacity", (d) => (d.active ? 1 : 0.65))
    .attr("marker-end", "url(#ko14-arrow)");

  const colors = {
    fact: "var(--blue)",
    rule: "var(--bronze)",
    hypothesis: "var(--emerald)",
    request: "var(--amber)",
    question: "var(--slate)",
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
    .attr("r", (d) => (d.type === "rule" ? 18 : 14))
    .attr("fill", (d) =>
      d.type === "rule" && d.ruleId === activeRule ? "rgba(198,155,101,0.22)" : "var(--surface)",
    )
    .attr("stroke", (d) => colors[d.type] || "var(--border)")
    .attr("stroke-width", (d) => (d.type === "rule" && d.ruleId === activeRule ? 2.4 : 1.4));

  nodeG
    .append("text")
    .attr("text-anchor", "middle")
    .attr("dy", (d) => (d.type === "rule" ? -24 : 26))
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

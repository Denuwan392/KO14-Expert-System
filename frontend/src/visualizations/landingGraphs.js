import * as d3 from "d3";
import { prefersReducedMotion } from "@/animations/gsapController.js";

export function renderHeroGraph(container) {
  if (!container) return;
  container.innerHTML = "";

  const width = Math.max(container.clientWidth || 840, 560);
  const height = 320;
  const reduced = prefersReducedMotion();

  const svg = d3
    .select(container)
    .append("svg")
    .attr("width", "100%")
    .attr("height", height)
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", "KO14 Knowledge Flow Diagram");

  const nodes = [
    { id: "indigenous", label: "Indigenous Records", x: 95, y: 80, r: 24 },
    { id: "scientific", label: "Scientific Principles", x: 95, y: 240, r: 24 },
    { id: "acquisition", label: "Acquisition", x: width * 0.3, y: 160, r: 24 },
    { id: "kb", label: "Knowledge Base", x: width * 0.5, y: 160, r: 30 },
    { id: "rules", label: "CLIPS Rules", x: width * 0.7, y: 80, r: 24 },
    { id: "clips", label: "BREADTH Engine", x: width * 0.7, y: 240, r: 24 },
    { id: "explanation", label: "Explanation", x: width - 95, y: 160, r: 24 },
  ];

  const links = [
    ["indigenous", "acquisition"],
    ["scientific", "acquisition"],
    ["acquisition", "kb"],
    ["kb", "rules"],
    ["kb", "clips"],
    ["rules", "clips"],
    ["clips", "explanation"],
  ];

  const g = svg.append("g");

  const paths = g
    .selectAll("path")
    .data(links)
    .enter()
    .append("path")
    .attr("d", (d) => {
      const s = nodes.find((n) => n.id === d[0]);
      const t = nodes.find((n) => n.id === d[1]);
      const mx = (s.x + t.x) / 2;
      return `M ${s.x} ${s.y} Q ${mx} ${s.y} ${t.x} ${t.y}`;
    })
    .attr("fill", "none")
    .attr("stroke", "var(--border-strong)")
    .attr("stroke-width", 1.3)
    .attr("stroke-dasharray", "4 4");

  if (!reduced) {
    paths.each(function (_, i) {
      const len = this.getTotalLength();
      d3.select(this)
        .attr("stroke-dasharray", len)
        .attr("stroke-dashoffset", len)
        .transition()
        .duration(900)
        .delay(i * 90)
        .attr("stroke-dashoffset", 0)
        .transition()
        .duration(400)
        .attr("stroke-dasharray", "4 4");
    });
  }

  const nodeG = g
    .selectAll(".node")
    .data(nodes)
    .enter()
    .append("g")
    .attr("transform", (d) => `translate(${d.x},${d.y})`)
    .style("opacity", reduced ? 1 : 0);

  if (!reduced) {
    nodeG
      .transition()
      .delay((_, i) => 200 + i * 80)
      .duration(450)
      .style("opacity", 1);
  }

  nodeG
    .append("circle")
    .attr("r", (d) => d.r)
    .attr("fill", "var(--surface)")
    .attr("stroke", "var(--bronze)")
    .attr("stroke-width", 1.3);

  nodeG
    .append("circle")
    .attr("r", (d) => d.r * 0.34)
    .attr("fill", "var(--bronze)")
    .attr("opacity", 0.25);

  nodeG
    .append("text")
    .attr("text-anchor", "middle")
    .attr("dy", (d) => d.r + 18)
    .attr("fill", "var(--text-2)")
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 11)
    .text((d) => d.label);
}

export function renderArchDiagram(container) {
  if (!container) return;
  container.innerHTML = "";

  const width = Math.max(container.clientWidth || 720, 460);
  const height = 340;
  const reduced = prefersReducedMotion();

  const svg = d3
    .select(container)
    .append("svg")
    .attr("width", "100%")
    .attr("height", height)
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", "KO14 5-Layer System Architecture");

  const layers = [
    { label: "Presentation", sub: "HTML5 · ES6+ · Tailwind · GSAP · D3", y: 20, w: Math.max(width - 80, 260), color: "var(--bronze)" },
    { label: "API Client", sub: "Fetch API · /api/v1 · OpenAPI Contracts", y: 84, w: Math.max(width - 140, 240), color: "var(--blue)" },
    { label: "FastAPI Service", sub: "Workflows · Pydantic · X-Admin-Key Auth", y: 148, w: Math.max(width - 200, 220), color: "var(--emerald)" },
    { label: "CLIPS Engine", sub: "CLIPSPy · Fresh Env · BREADTH + Salience", y: 212, w: Math.max(width - 260, 200), color: "var(--amber)" },
    { label: "Knowledge Store", sub: "SQLite · Versioned JSON · CLIPS Manifest", y: 276, w: Math.max(width - 320, 180), color: "var(--red)" },
  ];

  layers.forEach((layer, i) => {
    const g = svg
      .append("g")
      .attr("transform", `translate(${(width - layer.w) / 2},${layer.y})`)
      .style("opacity", reduced ? 1 : 0);

    if (!reduced) {
      g.transition().delay(i * 100).duration(450).style("opacity", 1);
    }

    g.append("rect")
      .attr("width", layer.w)
      .attr("height", 48)
      .attr("fill", "var(--surface-2)")
      .attr("stroke", layer.color)
      .attr("stroke-width", 1.2)
      .attr("rx", 3);

    g.append("text")
      .attr("x", 16)
      .attr("y", 20)
      .attr("fill", "var(--text)")
      .attr("font-family", "Space Grotesk, sans-serif")
      .attr("font-size", 14)
      .text(layer.label);

    g.append("text")
      .attr("x", 16)
      .attr("y", 37)
      .attr("fill", "var(--text-3)")
      .attr("font-family", "JetBrains Mono, monospace")
      .attr("font-size", 10)
      .text(layer.sub);
  });
}

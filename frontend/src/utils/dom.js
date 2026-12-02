export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === undefined || val === null || val === false) continue;
    if (key === "class") {
      node.className = val;
    } else if (key === "style" && typeof val === "string") {
      node.setAttribute("style", val);
    } else if (key.startsWith("on") && typeof val === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), val);
    } else if (key === "checked" || key === "disabled" || key === "selected") {
      node[key] = Boolean(val);
    } else if (key === "value") {
      node.value = val;
    } else {
      node.setAttribute(key, String(val));
    }
  }

  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === undefined || child === null || child === false) continue;
    node.appendChild(
      typeof child === "string" || typeof child === "number"
        ? document.createTextNode(String(child))
        : child,
    );
  }
  return node;
}

export function debounce(fn, ms = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export function stateBadgeClass(state) {
  const s = String(state || "").toLowerCase();
  if (s === "supported" || s === "approved" || s === "source-verified") return "badge-emerald";
  if (s === "contradicted" || s === "rejected") return "badge-red";
  if (
    s === "possible" ||
    s === "inferred" ||
    s === "pending-review" ||
    s === "submitted"
  ) {
    return "badge-bronze";
  }
  if (s === "synthetic-demo" || s === "insufficient evidence" || s === "draft") {
    return "badge-amber";
  }
  return "";
}

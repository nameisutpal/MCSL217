(function () {
  const data = window.ANSWER_SITE;
  const app = document.getElementById("app");
  const sectionNav = document.getElementById("sectionNav");
  const body = document.body;
  const SVG_NS = "http://www.w3.org/2000/svg";

  if (!data || !app) {
    return;
  }

  const savedTheme = localStorage.getItem("answer-theme");
  if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.textContent = document.documentElement.dataset.theme === "dark" ? "L" : "D";
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("answer-theme", next);
      themeToggle.textContent = next === "dark" ? "L" : "D";
    });
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs, text) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs || {}).forEach(([key, value]) => {
      node.setAttribute(key, value);
    });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function splitText(text, maxChars) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (next.length > maxChars && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function appendSvgText(svg, text, x, y, maxChars, className) {
    const textNode = svgEl("text", {
      x,
      y,
      "text-anchor": "middle",
      class: className || "svg-label"
    });
    splitText(text, maxChars).forEach((line, index) => {
      const tspan = svgEl("tspan", {
        x,
        dy: index === 0 ? 0 : 16
      }, line);
      textNode.appendChild(tspan);
    });
    svg.appendChild(textNode);
  }

  function svgMarker(id) {
    const defs = svgEl("defs");
    const marker = svgEl("marker", {
      id,
      viewBox: "0 0 10 10",
      refX: "9",
      refY: "5",
      markerWidth: "8",
      markerHeight: "8",
      orient: "auto-start-reverse"
    });
    marker.appendChild(svgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", class: "svg-arrow-head" }));
    defs.appendChild(marker);
    return defs;
  }

  function svgWrap(svg) {
    const wrap = el("div", "svg-scroll");
    svg.classList.add("diagram-svg");
    wrap.appendChild(svg);
    return wrap;
  }

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function allQuestions() {
    return data.sections.reduce((count, section) => count + section.questions.length, 0);
  }

  function codeCount() {
    return data.sections.reduce((count, section) => {
      return count + section.questions.reduce((inner, q) => inner + q.parts.filter((part) => part.type === "code").length, 0);
    }, 0);
  }

  function renderNav(activeId) {
    if (!sectionNav) return;
    sectionNav.innerHTML = "";
    data.sections.forEach((section) => {
      const link = el("a", "", section.shortTitle);
      link.href = section.page;
      if (section.id === activeId) {
        link.setAttribute("aria-current", "page");
      }
      sectionNav.appendChild(link);
    });
  }

  function renderHome() {
    renderNav("");
    app.innerHTML = "";

    const hero = el("section", "hero-panel");
    const copy = el("div");
    copy.appendChild(el("div", "eyebrow", "Exam-ready answer website"));
    copy.appendChild(el("h1", "", data.siteTitle));
    copy.appendChild(el("p", "lede", "A polished multi-page study workspace made from the uploaded PDF: diagrams, comparisons, SRS templates, C programs, testing tables, estimation formulas, and viva answers in one place."));

    const actions = el("div", "hero-actions");
    const search = el("label", "search-box");
    search.innerHTML = "<span>#</span><input id=\"homeSearch\" type=\"search\" placeholder=\"Search all sections, programs, models, DFDs...\" autocomplete=\"off\">";
    actions.appendChild(search);
    copy.appendChild(actions);

    const stats = el("div", "stats-grid");
    [
      [data.sections.length, "Sections"],
      [allQuestions(), "Questions answered"],
      [codeCount(), "Code boards"]
    ].forEach(([value, label]) => {
      const stat = el("div", "stat");
      stat.appendChild(el("strong", "", value));
      stat.appendChild(el("span", "", label));
      stats.appendChild(stat);
    });
    copy.appendChild(stats);

    const map = el("div", "knowledge-map");
    [
      ["SDLC", "Models, diagrams, and comparisons"],
      ["SRS", "Requirements, DFDs, ERDs, data dictionary"],
      ["C", "Programs with clean code snippets"],
      ["QA", "Quality, reliability, metrics, and testing"]
    ].forEach(([label, text]) => {
      const row = el("div", "map-row");
      row.appendChild(el("span", "map-token", label));
      row.appendChild(el("strong", "", text));
      map.appendChild(row);
    });

    hero.appendChild(copy);
    hero.appendChild(map);
    app.appendChild(hero);

    const grid = el("section", "section-grid");
    data.sections.forEach((section) => grid.appendChild(sectionCard(section)));
    app.appendChild(grid);

    const input = document.getElementById("homeSearch");
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      Array.from(grid.children).forEach((card) => {
        const text = card.dataset.searchText;
        card.hidden = query && !text.includes(query);
      });
    });
  }

  function sectionCard(section) {
    const card = el("a", "section-card");
    card.href = section.page;
    card.dataset.searchText = searchableSectionText(section);
    card.style.setProperty("--accent", section.accent);
    card.appendChild(el("span", "count", `${section.questions.length} answers`));
    card.appendChild(el("h2", "", section.title));
    card.appendChild(el("p", "", section.subtitle));
    const tags = el("div", "tag-list");
    section.tags.forEach((tag) => tags.appendChild(el("span", "", tag)));
    card.appendChild(tags);
    return card;
  }

  function searchableSectionText(section) {
    return [
      section.title,
      section.subtitle,
      section.tags.join(" "),
      section.questions.map((q) => q.q).join(" "),
      section.questions.map((q) => q.parts.map(partText).join(" ")).join(" ")
    ].join(" ").toLowerCase();
  }

  function partText(part) {
    if (part.text) return part.text;
    if (part.items) return part.items.join(" ");
    if (part.headers) return part.headers.join(" ") + " " + part.rows.flat().join(" ");
    if (part.steps) return part.steps.join(" ");
    if (part.content) return part.content;
    if (part.html) return part.html.replace(/<[^>]*>/g, " ");
    if (part.tree) return treeText(part.tree);
    return "";
  }

  function treeText(node) {
    return [node.label, ...(node.children || []).map(treeText)].join(" ");
  }

  function renderSection(section) {
    renderNav(section.id);
    app.innerHTML = "";
    document.title = `${section.title} | Answer Studio`;

    const hero = el("section", "section-hero");
    hero.style.setProperty("--accent", section.accent);
    hero.appendChild(el("div", "eyebrow", `${section.questions.length} detailed answers`));
    hero.appendChild(el("h1", "", section.title));
    hero.appendChild(el("p", "lede", section.subtitle));

    const toolbar = el("div", "section-actions");
    const search = el("label", "search-box");
    search.innerHTML = "<span>#</span><input id=\"sectionSearch\" type=\"search\" placeholder=\"Search inside this section...\" autocomplete=\"off\">";
    toolbar.appendChild(search);

    const printButton = el("button", "command-button", "Print");
    printButton.type = "button";
    printButton.addEventListener("click", () => window.print());
    toolbar.appendChild(printButton);

    const homeButton = el("a", "command-button", "Home");
    homeButton.href = "index.html";
    toolbar.appendChild(homeButton);
    hero.appendChild(toolbar);
    app.appendChild(hero);

    const layout = el("div", "section-layout");
    const list = el("section", "answer-list");
    const rail = el("aside", "side-rail");
    rail.appendChild(el("strong", "", "On this page"));

    section.questions.forEach((question, index) => {
      const id = `${section.id}-${index + 1}-${slug(question.q).slice(0, 48)}`;
      const card = renderQuestion(question, index + 1, id);
      list.appendChild(card);
      const link = el("a", "", `${index + 1}. ${question.q}`);
      link.href = `#${id}`;
      rail.appendChild(link);
    });

    const empty = el("div", "empty-state", "No answers match that search yet.");
    empty.hidden = true;
    list.appendChild(empty);

    layout.appendChild(list);
    layout.appendChild(rail);
    app.appendChild(layout);

    const input = document.getElementById("sectionSearch");
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      let shown = 0;
      Array.from(list.querySelectorAll(".answer-card")).forEach((card) => {
        const match = !query || card.dataset.searchText.includes(query);
        card.hidden = !match;
        if (match) shown += 1;
      });
      empty.hidden = shown !== 0;
    });
  }

  function renderQuestion(question, index, id) {
    const card = el("article", "answer-card");
    card.id = id;
    card.dataset.searchText = [question.q, question.parts.map(partText).join(" ")].join(" ").toLowerCase();

    const header = el("header");
    header.appendChild(el("span", "answer-index", `Q${index}`));
    header.appendChild(el("h2", "", question.q));
    card.appendChild(header);

    const body = el("div", "answer-body");
    question.parts.forEach((part) => renderPart(part, body));
    card.appendChild(body);
    return card;
  }

  function renderPart(part, parent) {
    if (part.type === "p") {
      parent.appendChild(el("p", "", part.text));
    }
    if (part.type === "ul" || part.type === "ol") {
      const list = el(part.type);
      part.items.forEach((item) => list.appendChild(el("li", "", item)));
      parent.appendChild(list);
    }
    if (part.type === "callout") {
      const box = el("div", "callout");
      box.appendChild(el("strong", "", part.label || "Note"));
      box.appendChild(el("p", "", part.text));
      parent.appendChild(box);
    }
    if (part.type === "table") {
      parent.appendChild(renderTable(part));
    }
    if (part.type === "code") {
      parent.appendChild(renderCode(part));
    }
    if (part.type === "flow") {
      parent.appendChild(renderFlow(part));
    }
    if (part.type === "tree") {
      parent.appendChild(renderTreeDiagram(part));
    }
    if (part.type === "formula") {
      parent.appendChild(el("div", "formula", part.text));
    }
    if (part.type === "html") {
      const box = el("div");
      box.innerHTML = part.html;
      parent.appendChild(box);
    }
  }

  function renderTable(part) {
    const wrap = el("div", "table-wrap");
    const table = el("table");
    const thead = el("thead");
    const headRow = el("tr");
    part.headers.forEach((header) => headRow.appendChild(el("th", "", header)));
    thead.appendChild(headRow);
    table.appendChild(thead);
    const tbody = el("tbody");
    part.rows.forEach((row) => {
      const tr = el("tr");
      row.forEach((cell) => tr.appendChild(el("td", "", cell)));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function renderCode(part) {
    const board = el("section", "code-board");
    const head = el("div", "code-head");
    head.appendChild(el("span", "", part.title || part.lang || "Code"));
    const copy = el("button", "copy-code", "Copy");
    copy.type = "button";
    head.appendChild(copy);
    board.appendChild(head);

    const pre = el("pre");
    const code = el("code");
    code.textContent = part.content;
    pre.appendChild(code);
    board.appendChild(pre);

    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(part.content);
        copy.textContent = "Copied";
        setTimeout(() => (copy.textContent = "Copy"), 1200);
      } catch (error) {
        copy.textContent = "Select";
      }
    });
    return board;
  }

  function renderFlow(part) {
    const diagram = el("section", "diagram");
    if (part.title) diagram.appendChild(el("div", "diagram-title", part.title));
    const nodeWidth = 148;
    const nodeHeight = 64;
    const gap = 42;
    const margin = 28;
    const width = Math.max(760, margin * 2 + part.steps.length * nodeWidth + (part.steps.length - 1) * gap);
    const height = 150;
    const markerId = `arrow-${slug(part.title || "flow")}`;
    const svg = svgEl("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": part.title || "Flow diagram" });
    svg.appendChild(svgMarker(markerId));

    part.steps.forEach((step, index) => {
      const x = margin + index * (nodeWidth + gap);
      const y = 44;
      svg.appendChild(svgEl("rect", { x, y, width: nodeWidth, height: nodeHeight, rx: 8, class: "svg-box svg-process" }));
      appendSvgText(svg, step, x + nodeWidth / 2, y + 28, 16, "svg-label");

      if (index < part.steps.length - 1) {
        const startX = x + nodeWidth;
        const endX = x + nodeWidth + gap - 8;
        svg.appendChild(svgEl("line", {
          x1: startX + 8,
          y1: y + nodeHeight / 2,
          x2: endX,
          y2: y + nodeHeight / 2,
          class: "svg-arrow",
          "marker-end": `url(#${markerId})`
        }));
      }
    });

    diagram.appendChild(svgWrap(svg));
    return diagram;
  }

  function renderTreeDiagram(part) {
    const diagram = el("section", "diagram");
    if (part.title) diagram.appendChild(el("div", "diagram-title", part.title));
    diagram.appendChild(svgWrap(buildTreeSvg(part)));
    return diagram;
  }

  function buildTreeSvg(part) {
    const nodeWidth = 154;
    const nodeHeight = 54;
    const leafGap = 38;
    const levelGap = 92;
    const top = 28;
    const left = 30;
    const root = part.tree;
    const nodes = [];
    const links = [];
    let leafIndex = 0;
    let maxDepth = 0;

    function layout(node, depth, parent) {
      maxDepth = Math.max(maxDepth, depth);
      const children = node.children || [];
      let x;

      if (children.length === 0) {
        x = left + leafIndex * (nodeWidth + leafGap) + nodeWidth / 2;
        leafIndex += 1;
      } else {
        const childPositions = children.map((child) => layout(child, depth + 1, node));
        x = (childPositions[0] + childPositions[childPositions.length - 1]) / 2;
      }

      const item = { node, x, y: top + depth * levelGap, depth };
      nodes.push(item);
      if (parent) {
        links.push({ parent, child: item });
      }
      return x;
    }

    layout(root, 0, null);
    const leafCount = Math.max(leafIndex, 1);
    const width = Math.max(820, left * 2 + leafCount * nodeWidth + (leafCount - 1) * leafGap);
    const height = top * 2 + (maxDepth + 1) * levelGap;
    const svg = svgEl("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": part.title || "Structure chart" });
    const nodeByRef = new Map(nodes.map((item) => [item.node, item]));

    links.forEach((link) => {
      const parent = nodeByRef.get(link.parent);
      const child = link.child;
      const midY = parent.y + nodeHeight + 18;
      const path = [
        `M ${parent.x} ${parent.y + nodeHeight}`,
        `L ${parent.x} ${midY}`,
        `L ${child.x} ${midY}`,
        `L ${child.x} ${child.y}`
      ].join(" ");
      svg.appendChild(svgEl("path", { d: path, class: "svg-connector" }));
    });

    nodes.forEach((item) => {
      svg.appendChild(svgEl("rect", {
        x: item.x - nodeWidth / 2,
        y: item.y,
        width: nodeWidth,
        height: nodeHeight,
        rx: 8,
        class: item.depth === 0 ? "svg-box svg-root" : "svg-box svg-module"
      }));
      appendSvgText(svg, item.node.label, item.x, item.y + 23, 18, "svg-label");
    });

    return svg;
  }

  if (body.dataset.page === "home") {
    renderHome();
  } else {
    const section = data.sections.find((item) => item.id === body.dataset.section);
    if (section) renderSection(section);
  }
})();

const baseMargin = 8;

for (const el of document.querySelectorAll(".rough-outline")) {
  const margin = Number(el.dataset.margin);
  const svg = el.querySelector(":scope > svg.outline");
  el.style.margin = `${margin}px`;

  const draw = () => {
    const pad = margin * 2 + baseMargin;
    svg.style.height = `calc(100% + ${pad * 2}px)`;
    svg.style.width = `calc(100% + ${pad * 2}px)`;
    svg.style.translate = `-${pad}px -${pad}px`;
    svg.innerHTML = "";

    for (let i = 0; i < 3; i++) {
      const path = rough.svg(svg).rectangle(
        margin + baseMargin,
        margin + baseMargin,
        svg.clientWidth - (margin + baseMargin) * 2,
        svg.clientHeight - (margin + baseMargin) * 2,
        { strokeWidth: el.dataset.thickness, roughness: 3, stroke: el.dataset.colour },
      );
      path.setAttribute("stroke-linecap", "round");
      path.style.display = i === 0 ? "block" : "none";
      svg.appendChild(path);
    }
  };

  let frame = 0;
  setInterval(() => {
    if (!svg.children.length) return;
    svg.children[frame % svg.children.length].style.display = "none";
    svg.children[++frame % svg.children.length].style.display = "block";
  }, 100);

  new ResizeObserver(draw).observe(el);
}

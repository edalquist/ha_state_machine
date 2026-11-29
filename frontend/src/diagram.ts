import type { ParsedFsm } from "./fsm-parser";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

interface DiagramEdge {
  from: string;
  to: string;
  label: string;
  kind: "trigger" | "timeout";
}

export function renderStateDiagramSvg(config: ParsedFsm | null): string {
  const width = 580;
  const height = 380;

  if (!config || config.states.length === 0) {
    return `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="State machine diagram placeholder">
      <text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="var(--secondary-text-color, #888)" font-size="13">
        Fix schema errors to preview the state diagram
      </text>
    </svg>`;
  }

  const { states, initial, transitions, timeouts, wildcards } = config;
  const count = states.length;
  const cx = width / 2;
  const cy = height / 2 + 12;
  const rx = count <= 2 ? 140 : Math.min(210, 120 + count * 16);
  const ry = count <= 2 ? 40 : Math.min(125, 72 + count * 10);

  const positions: Record<string, { x: number; y: number }> = {};
  states.forEach((stateName, idx) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * idx) / count;
    positions[stateName] = {
      x: count === 1 ? cx : cx + rx * Math.cos(angle),
      y: count === 1 ? cy : cy + ry * Math.sin(angle),
    };
  });

  const edges: DiagramEdge[] = [
    ...transitions.map((t) => ({
      from: t.source,
      to: t.dest,
      label: t.trigger,
      kind: "trigger" as const,
    })),
    ...Object.entries(timeouts).map(([from, spec]) => ({
      from,
      to: spec.to,
      label: `${spec.after}s`,
      kind: "timeout" as const,
    })),
  ];

  const defs = `
    <defs>
      <marker id="sm-arrow-trigger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary-color, #03a9f4)" />
      </marker>
      <marker id="sm-arrow-timeout" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warning-color, #ff9800)" />
      </marker>
    </defs>
  `;

  const pairCounts: Record<string, number> = {};
  const edgeMarkup = edges
    .map((edge) => {
      const p1 = positions[edge.from];
      const p2 = positions[edge.to];
      if (!p1 || !p2) return "";

      const color =
        edge.kind === "timeout"
          ? "var(--warning-color, #ff9800)"
          : "var(--primary-color, #03a9f4)";
      const dash = edge.kind === "timeout" ? 'stroke-dasharray="5,4"' : "";
      const marker =
        edge.kind === "timeout"
          ? "url(#sm-arrow-timeout)"
          : "url(#sm-arrow-trigger)";
      const safeLabel = escapeXml(edge.label);

      if (edge.from === edge.to) {
        const lx = p1.x;
        const ly = p1.y - 40;
        const labelW = Math.max(42, edge.label.length * 7.5 + 14);
        return `
          <g>
            <path d="M ${p1.x - 16} ${p1.y - 16} C ${p1.x - 32} ${p1.y - 56}, ${p1.x + 32} ${p1.y - 56}, ${p1.x + 16} ${p1.y - 18}"
                  fill="none" stroke="${color}" stroke-width="1.75" ${dash} marker-end="${marker}" />
            <rect x="${lx - labelW / 2}" y="${ly - 18}" width="${labelW}" height="17" rx="4"
                  fill="var(--card-background-color, #fff)" stroke="var(--divider-color, #ccc)" />
            <text x="${lx}" y="${ly - 6}" text-anchor="middle" fill="${color}" font-size="12" font-family="monospace">${safeLabel}</text>
          </g>
        `;
      }

      const pairKey = `${edge.from}->${edge.to}`;
      const pairIdx = (pairCounts[pairKey] = (pairCounts[pairKey] ?? 0) + 1);
      const hasReverse = edges.some(
        (other) => other.from === edge.to && other.to === edge.from
      );

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const nx = -uy;
      const ny = ux;

      const rNode = 28;
      const sx = p1.x + ux * rNode;
      const sy = p1.y + uy * rNode;
      const ex = p2.x - ux * (rNode + 4);
      const ey = p2.y - uy * (rNode + 4);

      const curveOffset = (hasReverse ? 24 : 0) + (pairIdx - 1) * 22;
      const mx = (sx + ex) / 2 + nx * curveOffset;
      const my = (sy + ey) / 2 + ny * curveOffset;
      const labelW = Math.max(38, edge.label.length * 7.5 + 14);

      return `
        <g>
          <path d="M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}"
                fill="none" stroke="${color}" stroke-width="1.75" ${dash} marker-end="${marker}" />
          <rect x="${mx - labelW / 2}" y="${my - 9}" width="${labelW}" height="17" rx="4"
                fill="var(--card-background-color, #fff)" stroke="var(--divider-color, #ccc)" />
          <text x="${mx}" y="${my + 4}" text-anchor="middle" fill="${color}" font-size="12" font-family="monospace">${safeLabel}</text>
        </g>
      `;
    })
    .join("");

  const wildcardEntries = Object.entries(wildcards);
  const wildcardBadge =
    wildcardEntries.length > 0
      ? (() => {
          const text = `* rules: ${wildcardEntries.map(([t, d]) => `${t} -> ${d}`).join(", ")}`;
          const badgeW = Math.min(width - 24, Math.max(160, text.length * 7.2 + 20));
          return `
            <g transform="translate(12, 12)">
              <rect width="${badgeW}" height="24" rx="6"
                    fill="var(--card-background-color, #fff)" stroke="var(--primary-color, #03a9f4)" />
              <text x="10" y="16" fill="var(--primary-color, #03a9f4)" font-size="12" font-family="monospace">${escapeXml(text)}</text>
            </g>
          `;
        })()
      : "";

  const nodeMarkup = states
    .map((stateName) => {
      const p = positions[stateName];
      const isInitial = stateName === initial;
      const nodeW = Math.max(76, stateName.length * 8.2 + 22);
      const stroke = isInitial
        ? "var(--success-color, #4caf50)"
        : "var(--divider-color, #888)";
      const strokeWidth = isInitial ? 2.25 : 1.5;
      const safeName = escapeXml(stateName);

      return `
        <g transform="translate(${p.x}, ${p.y})">
          <rect x="${-nodeW / 2}" y="-17" width="${nodeW}" height="34" rx="9"
                fill="var(--card-background-color, #fff)" stroke="${stroke}" stroke-width="${strokeWidth}" />
          <text x="0" y="4" text-anchor="middle" fill="var(--primary-text-color, #111)" font-size="12" font-weight="600" font-family="monospace">${safeName}</text>
          ${isInitial ? `<text x="0" y="-22" text-anchor="middle" fill="var(--success-color, #4caf50)" font-size="12" font-weight="600">INIT</text>` : ""}
        </g>
      `;
    })
    .join("");

  return `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="State machine diagram">${defs}${wildcardBadge}${edgeMarkup}${nodeMarkup}</svg>`;
}

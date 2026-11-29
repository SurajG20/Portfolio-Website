import { useState } from "react";
import { systemLayers } from "@/lib/showcase";

export default function SystemExplorer() {
  const [selected, setSelected] = useState<(typeof systemLayers)[number]["id"]>("backend");
  const layer = systemLayers.find((item) => item.id === selected) ?? systemLayers[1];

  return (
    <div className="system-explorer" data-layer={selected}>
      <div className="console-bar">
        <span className="console-lights" aria-hidden="true">
          ● ● ●
        </span>
        <span>how I connect the pieces</span>
        <span aria-hidden="true">⌘</span>
      </div>
      <div className="architecture-canvas" aria-hidden="true">
        <svg viewBox="0 0 460 200" fill="none">
          <path className="system-wire" d="M80 92H225M225 92H380M225 92V165H380M225 92V30H380" />
          <path key={selected} className="signal" d="M80 92H225M225 92H380" />
          <g className={selected === "frontend" ? "map-node active" : "map-node"}>
            <rect x="22" y="70" width="116" height="44" rx="8" />
            <text x="80" y="96">
              Interface
            </text>
          </g>
          <g className={selected === "backend" ? "map-node active" : "map-node"}>
            <rect x="170" y="65" width="110" height="54" rx="8" />
            <text x="225" y="96">
              API / workers
            </text>
          </g>
          <g className={selected === "ai" ? "map-node active" : "map-node"}>
            <rect x="325" y="8" width="112" height="44" rx="8" />
            <text x="381" y="35">
              AI / retrieval
            </text>
          </g>
          <g className={selected === "data" ? "map-node active" : "map-node"}>
            <rect x="325" y="70" width="112" height="44" rx="8" />
            <text x="381" y="96">
              Data / cache
            </text>
          </g>
          <g className={selected === "infra" ? "map-node active" : "map-node"}>
            <rect x="325" y="143" width="112" height="44" rx="8" />
            <text x="381" y="170">
              Deploy / observe
            </text>
          </g>
        </svg>
        <span className="diagram-caption">Conceptual system map / select a layer below</span>
      </div>
      <fieldset className="layer-controls">
        <legend className="sr-only">Explore my technical skills</legend>
        {systemLayers.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected === item.id}
            aria-controls="layer-detail"
            onClick={() => setSelected(item.id)}
          >
            <span>{item.symbol}</span>
            {item.label}
          </button>
        ))}
      </fieldset>
      <div id="layer-detail" className="layer-detail" aria-live="polite" aria-atomic="true">
        <p className="mono-label">{layer.tools}</p>
        <h3>{layer.title}</h3>
        <p>{layer.description}</p>
        <a href={layer.href}>
          {layer.evidence} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <noscript>
        <p className="no-script-note">
          JavaScript enables the layer selector. All five skill groups are also listed in About.
        </p>
      </noscript>
    </div>
  );
}

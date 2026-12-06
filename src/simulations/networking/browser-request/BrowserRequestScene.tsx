"use client";

import SimulationPlayer from "@/components/simulations/SimulationPlayer";
import { browserRequestScene } from "./scene";
import type { BrowserRequestState } from "./scene";

const nodes = [
  { id: "browser", label: "BROWSER", x: 100, y: 180 },
  { id: "dns", label: "DNS RESOLVER", x: 285, y: 90 },
  { id: "connection", label: "SECURE CONNECTION", x: 480, y: 180 },
  { id: "server", label: "WEB SERVER", x: 760, y: 180 },
];

function BrowserRequestDiagram({
  time,
  state,
}: {
  time: number;
  state: BrowserRequestState;
}) {
  const packetX =
    time < 6 ? 100 :
    time < 14 ? 285 :
    time < 22 ? 480 :
    time < 39 ? 760 :
    480;

  const activeNode =
    time < 6 ? "browser" :
    time < 14 ? "dns" :
    time < 30 ? "connection" :
    time < 39 ? "server" :
    "browser";

  return (
    <svg
      viewBox="0 0 960 480"
      role="img"
      aria-label="Animated diagram showing a browser request travelling through DNS and a secure connection to a web server"
      className="sv-browser-diagram"
    >
      <defs>
        <pattern id="sv-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="currentColor" opacity=".08" />
        </pattern>
        <filter id="sv-glow">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="960" height="480" rx="18" fill="#0b1110" />
      <rect width="960" height="480" rx="18" fill="url(#sv-grid)" />

      <path
        d="M100 180H760"
        stroke="#52635b"
        strokeWidth="3"
        strokeDasharray="8 10"
        opacity=".7"
      />
      <path
        d="M285 90V180"
        stroke="#52635b"
        strokeWidth="2"
        strokeDasharray="5 7"
      />

      {nodes.map((node) => {
        const active = activeNode === node.id;
        const complete =
          (node.id === "dns" && state.dnsResolved) ||
          (node.id === "connection" && state.connected && state.secure) ||
          (node.id === "server" && state.requested);

        return (
          <g key={node.id}>
            <rect
              x={node.x - 78}
              y={node.y - 38}
              width="156"
              height="76"
              rx="12"
              fill={active ? "#1b3026" : "#121c18"}
              stroke={active || complete ? "#b7f34a" : "#405047"}
              strokeWidth={active ? 2.5 : 1.5}
              filter={active ? "url(#sv-glow)" : undefined}
            />
            <circle
              cx={node.x}
              cy={node.y - 8}
              r="7"
              fill={complete ? "#b7f34a" : active ? "#e5f6c5" : "#66766c"}
            />
            <text
              x={node.x}
              y={node.y + 18}
              textAnchor="middle"
              fill="#edf5ed"
              fontSize="12"
              fontWeight="700"
              letterSpacing="1"
            >
              {node.label}
            </text>
          </g>
        );
      })}

      {time >= 6 && time < 48 && (
        <g transform={`translate(${packetX}, ${time < 14 ? 90 : 180})`}>
          <circle r="12" fill="#b7f34a" opacity=".2" />
          <circle r="5" fill="#b7f34a" filter="url(#sv-glow)" />
        </g>
      )}

      <g transform={`translate(${time < 39 ? packetX : 760 - (time - 39) * 35}, 270)`}>
        <rect x="-58" y="-18" width="116" height="36" rx="18" fill="#18251d" stroke="#b7f34a" />
        <text textAnchor="middle" y="5" fill="#dff7b7" fontSize="11" fontWeight="700">
          {time < 14 ? "DNS LOOKUP" : time < 22 ? "TCP" : time < 30 ? "TLS" : time < 39 ? "HTTP REQUEST" : "RESPONSE"}
        </text>
      </g>

      <text x="36" y="420" fill="#a8b9ad" fontSize="12">
        {state.dnsResolved ? "DNS resolved" : "Waiting for DNS"}
      </text>
      <text x="250" y="420" fill="#a8b9ad" fontSize="12">
        {state.connected ? "TCP connected" : "TCP pending"}
      </text>
      <text x="480" y="420" fill="#a8b9ad" fontSize="12">
        {state.secure ? "TLS secured" : "TLS pending"}
      </text>
      <text x="700" y="420" fill="#a8b9ad" fontSize="12">
        {state.responded ? "Response received" : "Awaiting response"}
      </text>
    </svg>
  );
}

export default function BrowserRequestScene() {
  return (
    <SimulationPlayer
      scene={browserRequestScene}
      renderScene={({ time, state }) => (
        <BrowserRequestDiagram
          time={time}
          state={state as BrowserRequestState}
        />
      )}
    />
  );
}

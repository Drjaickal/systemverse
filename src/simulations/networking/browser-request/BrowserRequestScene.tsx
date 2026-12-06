
"use client";

import { useId } from "react";
import SimulationPlayer from "@/components/simulations/SimulationPlayer";
import {
  browserRequestScene,
  type BrowserRequestState,
} from "./scene";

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
  const uniqueId = useId().replace(/:/g, "");

  // The visual timeline is derived from the scene definition.
  const steps = browserRequestScene.steps;

  const activeStepIndex = Math.max(
    0,
    steps.findIndex(
      (step) => time >= step.startTime && time < step.endTime,
    ),
  );

  const activeStep = steps[activeStepIndex] ?? steps[steps.length - 1];

  const stepDuration = activeStep.endTime - activeStep.startTime;

  const stepProgress = Math.max(
    0,
    Math.min(1, (time - activeStep.startTime) / stepDuration),
  );

  const activeNodes = [
    "browser",
    "dns",
    "connection",
    "connection",
    "server",
    "browser",
  ];

  const activeNode = activeNodes[activeStepIndex];

  const packetPositions = [
    { x: 100, y: 180 },
    { x: 285, y: 90 },
    { x: 480, y: 180 },
    { x: 480, y: 180 },
    { x: 760, y: 180 },
  ];

  const packetPosition =
    activeStepIndex === 5
      ? {
        x: 760 - 660 * stepProgress,
        y: 180,
      }
      : packetPositions[activeStepIndex] ?? packetPositions[0];

  const labels = [
    "URL",
    "DNS LOOKUP",
    "TCP",
    "TLS",
    "HTTP REQUEST",
    "RESPONSE",
  ];

  const completeNodes = {
    dns: state.dnsResolved,
    connection: state.connected && state.secure,
    server: state.requested,
    browser: state.responded,
  };

  return (
    <svg
      viewBox="0 0 960 480"
      role="img"
      aria-label="Animated browser request travelling through DNS, TCP, TLS and HTTP to a web server and back"
      className="sv-browser-diagram"
    >
      <defs>
        <pattern
          id={`${uniqueId}-grid`}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M32 0H0V32"
            fill="none"
            stroke="currentColor"
            opacity=".08"
          />
        </pattern>

        <filter id={`${uniqueId}-glow`}>
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="960" height="480" rx="18" fill="#0b1110" />

      <rect
        width="960"
        height="480"
        rx="18"
        fill={`url(#${uniqueId}-grid)`}
      />

      {/* Network connections */}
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

      {/* Network nodes */}
      {nodes.map((node) => {
        const active = activeNode === node.id;
        const complete =
          completeNodes[node.id as keyof typeof completeNodes];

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
              filter={
                active ? `url(#${uniqueId}-glow)` : undefined
              }
            />

            <circle
              cx={node.x}
              cy={node.y - 8}
              r="7"
              fill={
                complete
                  ? "#b7f34a"
                  : active
                    ? "#e5f6c5"
                    : "#66766c"
              }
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

      {/* Moving request / response packet */}
      {time > 0 && (
        <g transform={`translate(${packetPosition.x}, ${packetPosition.y})`}>
          <circle r="14" fill="#b7f34a" opacity=".2" />
          <circle
            r="6"
            fill="#b7f34a"
            filter={`url(#${uniqueId}-glow)`}
          />
        </g>
      )}

      {/* Current protocol stage */}
      <g transform="translate(480, 270)">
        <rect
          x="-65"
          y="-18"
          width="130"
          height="36"
          rx="18"
          fill="#18251d"
          stroke="#b7f34a"
        />

        <text
          textAnchor="middle"
          y="5"
          fill="#dff7b7"
          fontSize="11"
          fontWeight="700"
        >
          {labels[activeStepIndex]}
        </text>
      </g>

      {/* Connection status */}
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

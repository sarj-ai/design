"use client";

import { STEPS } from "@/lib/skills/correct-data";
import { cn } from "@/lib/utils";

const NODE_W = 160;
const NODE_H = 56;
const GAP = 40;
const TOP = 24;
const WIDTH = STEPS.length * NODE_W + (STEPS.length - 1) * GAP;
const HEIGHT = 168;
export function LoopDiagram({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  const last = (STEPS.length - 1) * (NODE_W + GAP) + NODE_W / 2;
  const loopY = TOP + NODE_H + 48;

  return (
    <svg
      aria-label="The /correct loop"
      className="w-full"
      role="group"
      viewBox={["-8", "0", String(WIDTH + 16), String(HEIGHT)].join(" ")}
    >
      <defs>
        <marker
          id="skill-arrow"
          markerHeight="8"
          markerWidth="8"
          orient="auto-start-reverse"
          refX="7"
          refY="4"
        >
          <path className="fill-muted-foreground" d="M0,0 L8,4 L0,8 z" />
        </marker>
      </defs>

      {STEPS.slice(0, -1).map((step, index) => {
        const x1 = index * (NODE_W + GAP) + NODE_W;
        return (
          <line
            className="stroke-muted-foreground"
            key={step.id}
            markerEnd="url(#skill-arrow)"
            strokeWidth={1.5}
            x1={x1 + 4}
            x2={x1 + GAP - 4}
            y1={TOP + NODE_H / 2}
            y2={TOP + NODE_H / 2}
          />
        );
      })}

      <path
        className="fill-none stroke-muted-foreground"
        d={[
          "M",
          String(last),
          ",",
          String(TOP + NODE_H + 4),
          " V",
          String(loopY),
          " H",
          String(NODE_W / 2),
          " V",
          String(TOP + NODE_H + 6),
        ].join("")}
        markerEnd="url(#skill-arrow)"
        strokeDasharray="4 4"
        strokeWidth={1.5}
      />
      <text
        className="fill-muted-foreground text-xs"
        textAnchor="middle"
        x={WIDTH / 2}
        y={loopY + 20}
      >
        The next run starts with the rules already in place
      </text>

      {STEPS.map((step, index) => {
        const x = index * (NODE_W + GAP);
        const selected = step.id === active;
        return (
          <g
            aria-label={step.title}
            aria-pressed={selected}
            className="cursor-pointer outline-none"
            key={step.id}
            onClick={() => onSelect(step.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(step.id);
              }
            }}
            role="button"
            tabIndex={0}
          >
            <rect
              className={cn(
                "transition-colors duration-150 ease-out-cubic motion-reduce:transition-none",
                selected
                  ? "fill-primary stroke-primary"
                  : "fill-card stroke-border hover:fill-muted",
              )}
              height={NODE_H}
              rx={12}
              strokeWidth={1.5}
              width={NODE_W}
              x={x}
              y={TOP}
            />
            <text
              className={cn(
                "pointer-events-none text-xs",
                selected ? "fill-primary-foreground" : "fill-muted-foreground",
              )}
              textAnchor="middle"
              x={x + NODE_W / 2}
              y={TOP + 22}
            >
              Step {index + 1}
            </text>
            <text
              className={cn(
                "pointer-events-none text-sm font-medium",
                selected ? "fill-primary-foreground" : "fill-foreground",
              )}
              textAnchor="middle"
              x={x + NODE_W / 2}
              y={TOP + 40}
            >
              {step.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

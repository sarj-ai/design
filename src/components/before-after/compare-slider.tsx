"use client";

import Image from "next/image";
import * as React from "react";

import { DragIcon } from "@/components/before-after/icons";
import { Badge } from "@/components/ui/badge";

const STEP = 5 as const;
const MAX_HEIGHT = 720 as const;

interface CompareSliderProps {
  before: string;
  after: string;
  alt: string;
  width: number;
  height: number;
}

export function CompareSlider({
  before,
  after,
  alt,
  width,
  height,
}: CompareSliderProps) {
  const [position, setPosition] = React.useState(50);
  const frame = React.useRef<HTMLDivElement>(null);

  function moveTo(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (rect === undefined || rect.width === 0) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    moveTo(event.clientX);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      moveTo(event.clientX);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const next = keyTarget(event.key, position);
    if (next === undefined) return;
    event.preventDefault();
    setPosition(next);
  }

  const edge = [String(position), "%"].join("");

  return (
    <div
      className="relative mx-auto w-full cursor-ew-resize touch-none overflow-hidden rounded-2xl bg-muted select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      ref={frame}
      style={{ maxWidth: Math.min(width, (width * MAX_HEIGHT) / height) }}
    >
      <Image
        alt={["Before:", alt].join(" ")}
        className="block h-auto w-full"
        draggable={false}
        height={height}
        src={before}
        unoptimized
        width={width}
      />
      <Image
        alt={["After:", alt].join(" ")}
        className="absolute inset-0 h-full w-full object-cover object-top"
        draggable={false}
        height={height}
        src={after}
        style={{ clipPath: ["inset(0 0 0 ", edge, ")"].join("") }}
        unoptimized
        width={width}
      />

      <Badge className="absolute start-3 top-3" variant="secondary">
        Before
      </Badge>
      <Badge className="absolute end-3 top-3">After</Badge>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-primary"
        style={{ left: edge }}
      />
      <div
        aria-label="Before and after"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={Math.round(position)}
        className="absolute top-1/2 flex size-9 -translate-1/2 items-center justify-center rounded-full bg-background text-foreground ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onKeyDown={onKeyDown}
        role="slider"
        style={{ left: edge }}
        tabIndex={0}
      >
        <DragIcon className="size-4" />
      </div>
    </div>
  );
}

function clamp(value: number) {
  return Math.min(100, Math.max(0, value));
}

function keyTarget(key: string, position: number) {
  if (key === "ArrowLeft" || key === "ArrowDown") return clamp(position - STEP);
  if (key === "ArrowRight" || key === "ArrowUp") return clamp(position + STEP);
  if (key === "Home") return 0;
  if (key === "End") return 100;
  return undefined;
}

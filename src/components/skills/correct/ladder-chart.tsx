"use client";

import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";

import { type ChartConfig, ChartContainer } from "@/components/ui/chart";
import { LEVELS } from "@/lib/skills/correct-data";

const HUES = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
] as const;

const config = {
  strength: { label: "How well the fix stops the mistake" },
} as const satisfies ChartConfig;
export function LadderChart() {
  const data = LEVELS.map((level, index) => ({
    fill: HUES[index % HUES.length],
    name: level.name,
    strength: level.strength,
    short: level.short,
  }));

  return (
    <ChartContainer className="aspect-auto h-56 w-full" config={config}>
      <BarChart
        accessibilityLayer
        barCategoryGap="24%"
        data={data}
        layout="vertical"
        margin={{ left: 0, right: 96, top: 0, bottom: 0 }}
      >
        <XAxis domain={[0, 4]} hide type="number" />
        <YAxis
          axisLine={false}
          dataKey="name"
          tickLine={false}
          tickMargin={8}
          type="category"
          width={140}
        />
        <Bar dataKey="strength" isAnimationActive={false} radius={6}>
          <LabelList
            className="fill-muted-foreground"
            dataKey="short"
            fontSize={12}
            offset={12}
            position="right"
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

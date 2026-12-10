export interface Change {
  id: string;
  group: string;
  title: string;
  summary: string;
  shipped: string;
  before: string;
  after: string;
  width: number;
  height: number;
  ticket?: string;
  href?: string;
}

export const BEFORE_AFTER = [
  {
    id: "scenario-configuration",
    group: "Scenario page",
    title: "Configuration",
    summary:
      "Cards share one header style, languages are compact chips with the timezone, and long helper text moved into (i) hints.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-configuration-before.webp",
    after: "/before-after/scenario-configuration-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-scenario",
    group: "Scenario page",
    title: "Scenario",
    summary:
      "Shorter card copy, pill tabs for the language switch, and a cleaner prompt editor toolbar.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-scenario-before.webp",
    after: "/before-after/scenario-scenario-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-schedule",
    group: "Scenario page",
    title: "Schedule",
    summary:
      "Calling window, dial policy and retries keep every fact in fewer words, with Save at the foot of the card.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-schedule-before.webp",
    after: "/before-after/scenario-schedule-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-optimizations",
    group: "Scenario page",
    title: "Optimizations",
    summary:
      "One Call insights card grouped by category, with expandable rows that list the calls.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-optimizations-before.webp",
    after: "/before-after/scenario-optimizations-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-tests",
    group: "Scenario page",
    title: "Tests",
    summary: "40px rows, a simpler add menu, and Run moved into the toolbar.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-tests-before.webp",
    after: "/before-after/scenario-tests-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-dashboard",
    group: "Scenario dashboard",
    title: "Overview",
    summary:
      "Pill sub-tabs above the filters, a KPI strip that switches the chart, and the last 90 days by default.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-dashboard-before.webp",
    after: "/before-after/scenario-dashboard-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-dashboard-failures",
    group: "Scenario dashboard",
    title: "Failures and tools",
    summary:
      "Call endings, transfers, tool errors and failed calls in one KPI strip, with a chart of how calls ended.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-dashboard-failures-before.webp",
    after: "/before-after/scenario-dashboard-failures-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-dashboard-usage",
    group: "Scenario dashboard",
    title: "Usage and cost",
    summary:
      "Estimated total and cost per conversation up top, a cost-by-week chart, and line items with usage bars.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-dashboard-usage-before.webp",
    after: "/before-after/scenario-dashboard-usage-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "scenario-dashboard-topics",
    group: "Scenario dashboard",
    title: "Topics and trends",
    summary:
      "Same content in the new card style, with a steady height so the page doesn't jump while it loads.",
    shipped: "2026-12-10",
    before: "/before-after/scenario-dashboard-topics-before.webp",
    after: "/before-after/scenario-dashboard-topics-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16250",
    href: "https://github.com/sarj-ai/platform/pull/16250",
  },
  {
    id: "conversations-call-drawer",
    group: "Conversations",
    title: "Call drawer",
    summary:
      "The transcript is always visible with the Enhanced and Raw views back, so tool calls show again, and the copy menu can copy either one.",
    shipped: "2026-12-10",
    before: "/before-after/conversations-call-drawer-before.webp",
    after: "/before-after/conversations-call-drawer-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16323",
    href: "https://github.com/sarj-ai/platform/pull/16323",
  },
  {
    id: "conversations-calls-table",
    group: "Conversations",
    title: "Calls table",
    summary:
      "The transcript icon is gone from each row, which leaves more room for the call details.",
    shipped: "2026-12-10",
    before: "/before-after/conversations-calls-table-before.webp",
    after: "/before-after/conversations-calls-table-after.webp",
    width: 1600,
    height: 1111,
    ticket: "PR #16323",
    href: "https://github.com/sarj-ai/platform/pull/16323",
  },
] as const satisfies readonly Change[];

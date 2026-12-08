export { default as SKILL_MD } from "../../../registry/skill-correct/SKILL.md";

export const SKILL_SOURCE = {
  repo: "cursor/plugins",
  path: "pstack/skills/correct/SKILL.md",
} as const;
export const REGISTRY_ITEM = "skill-correct";

export const MANUAL_PATH = ".claude/skills/correct/SKILL.md";

export const FILE_TREE = `.claude/
└── skills/
    └── correct/
        └── SKILL.md`;

export const EXAMPLE_PROMPT = `/correct

Agents keep creating duplicate components instead
of reusing our existing design system components.
Investigate and prevent this from happening again.`;
export const STEPS = [
  {
    id: "find",
    label: "Find repeats",
    title: "Look for mistakes that happened twice or more",
    body: "Look through recent Git history, where code changes are saved, and read the review comments. Group mistakes that have the same cause.",
  },
  {
    id: "level",
    label: "Pick a fix",
    title: "Choose the strongest fix that works",
    body: "First, see if you can change the code so the wrong way is gone. If that won’t work, add an automatic check that flags the mistake and tells the agent what to do instead. Next, try a test that runs the code and checks what it does. Leave a note as a last resort, since agents can skip it.",
  },
  {
    id: "fix",
    label: "Make the fix",
    title: "Fix the mistakes that happen most often",
    body: "Save each fix as its own change in Git so you can review or undo it on its own.",
  },
  {
    id: "prove",
    label: "Try the check",
    title: "Show that each new check catches a real past mistake",
    body: "Run the same check on your computer and in the checks that run when you share code changes. If a person approves an exception, note why it’s needed and when it expires on the line it applies to.",
  },
  {
    id: "table",
    label: "List the rules",
    title: "Keep track of what backs up each rule",
    body: "Keep a table in the file agents read for instructions. For each rule, list what stops or catches the mistake. Remove rules for mistakes the code no longer allows.",
  },
] as const;
export const LEVELS = [
  {
    id: "architecture",
    name: "Change the code",
    short: "Prevents",
    strength: 4,
  },
  {
    id: "types",
    name: "Add a code check",
    short: "Blocks",
    strength: 3,
  },
  {
    id: "tests",
    name: "Add a test",
    short: "Catches",
    strength: 2,
  },
  {
    id: "docs",
    name: "Leave a note",
    short: "Reminds",
    strength: 1,
  },
] as const;

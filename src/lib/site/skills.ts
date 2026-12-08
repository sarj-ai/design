import { CheckmarkBadge02Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export interface Skill {
  href: string;
  title: string;
  meta: string;
  description: string;
  icon: IconSvgElement;
  poster: string;
}
export const SKILLS = [
  {
    href: "/skills/correct",
    title: "Correct",
    meta: "Claude Code skill",
    description:
      "Finds mistakes AI keeps making in your code and changes your project to stop them.",
    icon: CheckmarkBadge02Icon,
    poster: "/skills/correct/poster.webp",
  },
] as const satisfies readonly Skill[];

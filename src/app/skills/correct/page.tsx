import { SiteNav } from "@/components/shell/site-nav";
import { SkillPage } from "@/components/skills/correct/skill-page";

export const metadata = {
  title: "Correct",
  description:
    "Turns the mistakes you keep correcting into rules the repo enforces.",
} as const;

export default function CorrectSkill() {
  return (
    <>
      <SiteNav />
      <SkillPage />
    </>
  );
}

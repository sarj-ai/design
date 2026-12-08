import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

import { SiteNav } from "@/components/shell/site-nav";
import { SKILLS } from "@/lib/site/skills";

export const metadata = {
  title: "Skills",
  description: "Agent skills, each explained with diagrams.",
} as const;

export default function SkillsIndex() {
  return (
    <>
      <SiteNav />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-8 pt-8 pb-8">
        <h1 className="sr-only">Skills</h1>

        <div className="grid gap-6 md:grid-cols-2">
          {SKILLS.map(({ href, title, meta, icon, poster }) => (
            <article
              className="site-window window-enter relative flex flex-col"
              key={href}
            >
              <div className="flex items-center gap-3 px-3 pt-1 pb-2">
                <div aria-hidden className="flex w-16 gap-1.5">
                  <span className="size-2.5 rounded-full bg-destructive/70" />
                  <span className="size-2.5 rounded-full bg-warning/70" />
                  <span className="size-2.5 rounded-full bg-success/70" />
                </div>
                <span className="flex-1 truncate text-center text-xs text-muted-foreground">
                  design.sarj.ai{href}
                </span>
                <div aria-hidden className="w-16" />
              </div>

              <Image
                alt={title}
                className="rounded-2xl"
                height={600}
                src={poster}
                unoptimized
                width={1280}
              />

              <div className="flex items-center gap-3 px-3 pt-4 pb-3">
                <span className="site-window-badge relative flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                  <HugeiconsIcon
                    className="size-4"
                    icon={icon}
                    strokeWidth={1.8}
                  />
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <h2 className="truncate text-base font-semibold">
                    <Link className="after:absolute after:inset-0" href={href}>
                      {title}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted-foreground">{meta}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";

import { SiteNav } from "@/components/shell/site-nav";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { WEEKS } from "@/lib/site/before-after-weeks";

export const metadata = {
  title: "Before / after",
  description: "What changed in the product, week by week.",
} as const;

export default function BeforeAfterIndex() {
  return (
    <>
      <SiteNav />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-8 pt-8 pb-8">
        <h1 className="sr-only">Before / after</h1>

        {WEEKS.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No changes yet</EmptyTitle>
              <EmptyDescription>
                Run /sj-ba to add this week&apos;s changes.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {WEEKS.map((week) => {
              const href = ["/before-after/", week.slug].join("");
              const cover = week.changes.at(0);
              return (
                <article
                  className="site-window window-enter relative flex flex-col"
                  key={week.slug}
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

                  {cover === undefined ? null : (
                    <Image
                      alt={cover.title}
                      className="rounded-2xl"
                      height={cover.height}
                      src={cover.after}
                      unoptimized
                      width={cover.width}
                    />
                  )}

                  <div className="flex flex-col gap-0.5 px-3 pt-4 pb-3">
                    <h2 className="text-base font-semibold">
                      <Link
                        className="after:absolute after:inset-0"
                        href={href}
                      >
                        Week {week.number}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {week.range} · {week.changes.length}{" "}
                      {week.changes.length === 1 ? "change" : "changes"}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </>
  );
}

import { CompareSlider } from "@/components/before-after/compare-slider";
import { OpenIcon } from "@/components/before-after/icons";
import { WeekToc } from "@/components/before-after/week-toc";
import type { Change } from "@/lib/site/before-after";
import type { Week } from "@/lib/site/before-after-weeks";

export function WeekPage({ week }: { week: Week }) {
  return (
    <main className="relative mx-auto flex w-full max-w-5xl flex-col gap-8 px-8 pt-8 pb-16">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Week {week.number}</h1>
        <p className="text-sm text-muted-foreground">{week.range}</p>
      </header>

      <WeekToc changes={week.changes} />

      {week.changes.map((change) => (
        <ChangeCard change={change} key={change.id} />
      ))}
    </main>
  );
}

function ChangeCard({ change }: { change: Change }) {
  return (
    <article
      className="site-window flex scroll-mt-28 flex-col gap-1"
      id={change.id}
    >
      <CompareSlider
        after={change.after}
        alt={change.title}
        before={change.before}
        height={change.height}
        width={change.width}
      />
      <div className="flex items-start justify-between gap-4 px-3 pt-3 pb-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-xs text-muted-foreground">{change.group}</p>
          <h2 className="text-base font-semibold">{change.title}</h2>
          <p className="text-sm text-muted-foreground">{change.summary}</p>
        </div>
        {change.href === undefined ? null : (
          <a
            className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            href={change.href}
            rel="noreferrer"
            target="_blank"
          >
            {change.ticket ?? "Open"}
            <OpenIcon className="size-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

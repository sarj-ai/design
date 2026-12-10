"use client";

import * as React from "react";

import type { Change } from "@/lib/site/before-after";

export function WeekToc({ changes }: { changes: readonly Change[] }) {
  const [active, setActive] = React.useState(changes[0]?.id);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible === undefined) return;
        setActive(visible.target.id);
        history.replaceState(null, "", ["#", visible.target.id].join(""));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const change of changes) {
      const element = document.getElementById(change.id);
      if (element !== null) observer.observe(element);
    }
    return () => {
      observer.disconnect();
    };
  }, [changes]);

  const groups = groupChanges(changes);

  return (
    <nav
      aria-label="On this page"
      className="absolute top-0 right-full hidden h-full w-56 ps-4 pe-8 toc:block"
    >
      <div className="sticky top-28 flex flex-col gap-4 pt-8">
        {groups.map(([group, items]) => (
          <div className="flex flex-col gap-1" key={group}>
            <p className="text-sm font-medium">{group}</p>
            <div className="flex flex-col border-s">
              {items.map((change) => (
                <a
                  aria-current={change.id === active ? "location" : undefined}
                  className="-ms-px truncate border-s border-transparent py-1 ps-3 text-sm text-muted-foreground transition-colors duration-150 ease-out-cubic hover:text-foreground aria-[current=location]:border-foreground aria-[current=location]:text-foreground motion-reduce:transition-none"
                  href={["#", change.id].join("")}
                  key={change.id}
                >
                  {change.title}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </nav>
  );
}

function groupChanges(changes: readonly Change[]) {
  const groups = new Map<string, Change[]>();
  for (const change of changes) {
    groups.set(change.group, [...(groups.get(change.group) ?? []), change]);
  }
  return groups.entries().toArray();
}

import { notFound } from "next/navigation";

import { WeekPage } from "@/components/before-after/week-page";
import { SiteNav } from "@/components/shell/site-nav";
import { WEEKS, weekBySlug } from "@/lib/site/before-after-weeks";

export const dynamicParams = false;

export function generateStaticParams() {
  return WEEKS.map((week) => ({ week: week.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ week: string }>;
}) {
  const { week: slug } = await params;
  const week = weekBySlug(slug);
  return {
    title:
      week === undefined
        ? "Before / after"
        : ["Week", String(week.number), "· Before / after"].join(" "),
  };
}

export default async function BeforeAfterWeek({
  params,
}: {
  params: Promise<{ week: string }>;
}) {
  const { week: slug } = await params;
  const week = weekBySlug(slug);
  if (week === undefined) notFound();

  return (
    <>
      <SiteNav />
      <WeekPage week={week} />
    </>
  );
}

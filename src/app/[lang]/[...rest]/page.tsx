import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; rest: string[] }>;
}): Promise<Metadata> {
  const locale = requireLocale((await params).lang);
  const { notFound } = getContentFor(locale);

  return {
    title: notFound.meta.title,
    description: notFound.meta.description,
    robots: { index: false, follow: true },
  };
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ lang: string; rest: string[] }>;
}) {
  await params;
  notFound();
}

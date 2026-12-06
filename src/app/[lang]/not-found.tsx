import { lang } from "next/root-params";

import { NotFoundContent } from "@/components/sections/inner/not-found";
import { getContentFor } from "@/content";
import { requireLocale } from "@/lib/locale";

export default async function NotFound() {
  const locale = requireLocale(await lang());
  const { notFound } = getContentFor(locale);

  return (
    <NotFoundContent
      locale={locale}
      eyebrow={notFound.eyebrow}
      title={notFound.title}
      lede={notFound.lede}
      directoryLabel={notFound.directoryLabel}
      links={notFound.links}
      image={notFound.image}
    />
  );
}

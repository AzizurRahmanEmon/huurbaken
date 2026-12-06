import { NextResponse, type NextRequest } from "next/server";

import { isPropertySlug } from "@/data/property-slugs";
import { defaultLocale, isLocale, type Locale } from "@/lib/locales";

function pickLocale(header: string | null): Locale {
  if (!header) {
    return defaultLocale;
  }

  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, ...parameters] = part.trim().split(";");
      const quality = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="));
      const value = quality ? Number(quality.slice(2)) : 1;

      return { tag: tag.toLowerCase(), quality: Number.isFinite(value) ? value : 1 };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of preferred) {
    const language = tag.split("-")[0];

    if (isLocale(language)) {
      return language;
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [firstSegment, section, slug, ...rest] = pathname
    .split("/")
    .filter(Boolean);

  if (isLocale(firstSegment)) {
    if (
      section === "property" &&
      (!slug || !isPropertySlug(slug) || rest.length > 0)
    ) {
      return NextResponse.rewrite(request.nextUrl, { status: 404 });
    }

    return NextResponse.next();
  }

  const locale = pickLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

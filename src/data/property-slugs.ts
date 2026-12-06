export const PROPERTY_SLUGS = [
  "apartment-buildings",
  "mixed-use",
  "single-houses",
  "portfolios",
] as const;

export type PropertySlug = (typeof PROPERTY_SLUGS)[number];

export function isPropertySlug(value: string): value is PropertySlug {
  return PROPERTY_SLUGS.some((slug) => slug === value);
}

export function propertyPath(slug: PropertySlug): `/property/${PropertySlug}` {
  return `/property/${slug}`;
}

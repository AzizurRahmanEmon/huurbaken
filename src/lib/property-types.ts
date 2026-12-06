export const propertyTypes = ["individual", "single", "building", "mixed", "portfolio"] as const;

export type PropertyType = (typeof propertyTypes)[number];

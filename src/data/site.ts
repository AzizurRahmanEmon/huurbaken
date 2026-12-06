export const site = {
  name: "Huurbaken",
  legalName: "Huurbaken B.V.",
  url: "https://www.example.com",
  phone: "+31 20 555 0142",
  phoneHref: "tel:+31205550142",
  email: "hello@example.com",
  emailHref: "mailto:hello@example.com",
  address: {
    street: "Example street 00",
    postalCode: "1000 AA",
    city: "Amsterdam",
    country: "Netherlands",
  },
  kvk: "KvK 00000000",
  copyrightYear: 2026,
} as const;

export const addressLines = [site.address.street, `${site.address.postalCode} ${site.address.city}`];

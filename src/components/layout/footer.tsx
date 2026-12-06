import Link from "next/link";
import type { ReactNode } from "react";

import { CtaLink } from "@/components/layout/cta-link";
import { BrandMark } from "@/components/ui/brand-mark";
import { Container } from "@/components/ui/container";
import { addressLines, site } from "@/data/site";
import type { Locale, SiteContent } from "@/content/types";

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-paper/62">
        {title}
      </h2>
      <ul className="grid gap-2.5 text-[15px] leading-[1.5]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("tel:") || href.startsWith("mailto:");
  const className =
    "break-words no-underline transition-[color,text-decoration-color] duration-200 hover:underline hover:decoration-brick-soft focus-visible:underline focus-visible:decoration-brick-soft";

  return (
    <li>
      {external ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      )}
    </li>
  );
}

export function Footer({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}) {
  const footer = content.footer;
  const explore = content.nav.links.filter((link) => link.href !== "/about");

  return (
    <footer className="bg-brick-deep pt-16 text-paper">
      <Container className="grid gap-12 border-b border-paper/22 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-20">
        <div className="min-w-0">
          <BrandMark tone="footer" className="h-auto w-10" />
          <p className="mt-[22px] font-serif text-[clamp(40px,6vw,64px)] font-medium leading-none tracking-[-0.02em]">
            {footer.title}
          </p>
          <p className="mt-[18px] max-w-[22em] text-paper/82">{footer.sub}</p>
          <CtaLink locale={locale} label={footer.cta} variant="footer" />
        </div>

        <nav
          aria-label={content.nav.footerLabel}
          className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-9 xl:grid-cols-4"
        >
          <FooterColumn title={footer.contactTitle}>
            <FooterLink href={site.phoneHref}>{site.phone}</FooterLink>
            <FooterLink href={site.emailHref}>{site.email}</FooterLink>
            <li>
              {addressLines[0]}
              <br />
              {addressLines[1]}
            </li>
          </FooterColumn>

          <FooterColumn title={footer.exploreTitle}>
            {explore.map((link) => (
              <FooterLink key={link.href} href={`/${locale}${link.href}`}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title={footer.companyTitle}>
            <FooterLink href={`/${locale}/about`}>{footer.about}</FooterLink>
            <li>
              {site.legalName}
              <br />
              {site.kvk}
            </li>
          </FooterColumn>

          <FooterColumn title={footer.legalTitle}>
            <FooterLink href={`/${locale}/privacy`}>{footer.privacy}</FooterLink>
            <FooterLink href={`/${locale}/terms`}>{footer.terms}</FooterLink>
          </FooterColumn>
        </nav>
      </Container>

      <Container className="flex flex-col gap-2 pb-8 pt-6 text-[13px] text-paper/72 md:flex-row md:justify-between">
        <span>{footer.copyright}</span>
        <span>{footer.disclaimer}</span>
      </Container>
    </footer>
  );
}

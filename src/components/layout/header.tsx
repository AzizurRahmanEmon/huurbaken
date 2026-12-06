import { Brand } from "@/components/layout/brand";
import { CtaLink } from "@/components/layout/cta-link";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { MenuButton } from "@/components/layout/menu-button";
import { MobilePanel } from "@/components/layout/mobile-panel";
import { NavLinks } from "@/components/layout/nav-links";
import { Container } from "@/components/ui/container";
import type { Locale, SiteContent } from "@/content/types";

export function Header({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[68px] md:h-[72px]">
        <Brand locale={locale} label={content.nav.brandHome} />

        <nav
          aria-label={content.nav.mainLabel}
          className="hidden items-center gap-7 text-sm xl:flex"
        >
          <NavLinks locale={locale} items={content.nav.links} variant="desktop" />
        </nav>

        <div className="flex items-center gap-4">
          <LocaleSwitch locale={locale} label={content.nav.languageLabel} />
          <CtaLink
            locale={locale}
            label={content.nav.cta}
            variant="header"
            size="sm"
            className="hidden sm:inline-flex"
          />
          <MenuButton openLabel={content.nav.menuOpen} closeLabel={content.nav.menuClose} />
        </div>
      </Container>

      <MobilePanel
        locale={locale}
        items={content.nav.links}
        cta={content.nav.cta}
        label={content.nav.mobileLabel}
        languageLabel={content.nav.languageLabel}
      />
    </header>
  );
}

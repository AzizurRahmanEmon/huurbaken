import { ContactForm } from "@/components/forms/contact-form";
import { ContactFacts } from "@/components/ui/facts";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Lede } from "@/components/ui/typography";
import { Split } from "@/components/ui/split";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import type { Locale, SiteContent } from "@/content/types";

type ContactContent = SiteContent["home"]["contact"];

export function ContactSection({
  locale,
  content,
  testLabel,
  optionalLabel,
  page = false,
}: {
  locale: Locale;
  content: ContactContent;
  testLabel: string;
  optionalLabel: string;
  page?: boolean;
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={cn(
        "bg-ink text-on-dark",
        page
          ? "pb-16 pt-12 sm:pb-20 md:pb-24 lg:pb-[120px] lg:pt-20"
          : "py-16 sm:py-20 md:py-24 lg:py-[120px]",
      )}
    >
      <Container>
        <Reveal className="w-full">
          <Split variant="contact">
            <div>
              <Eyebrow dark>{content.eyebrow}</Eyebrow>
              {page ? (
                <h1
                  id="contact-title"
                  className="mt-[18px] max-w-[15em] text-balance font-serif text-[clamp(32px,4.2vw,46px)] font-medium leading-[1.08] tracking-[-0.02em]"
                >
                  {content.title}
                </h1>
              ) : (
                <h2
                  id="contact-title"
                  className="mt-[18px] max-w-[15em] text-balance font-serif text-[clamp(32px,4.2vw,46px)] font-medium leading-[1.08] tracking-[-0.02em]"
                >
                  {content.title}
                </h2>
              )}
              <Lede dark className="mt-[22px]">
                {content.lede}
              </Lede>

              <ContactFacts
                items={content.facts}
                testLabel={testLabel}
                className="mt-10"
              />
            </div>

            <ContactForm
              locale={locale}
              labels={content.form}
              optionalLabel={optionalLabel}
            />
          </Split>
        </Reveal>
      </Container>
    </section>
  );
}

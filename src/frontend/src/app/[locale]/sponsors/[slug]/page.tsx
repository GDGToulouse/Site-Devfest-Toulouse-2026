import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { getSponsorPage } from "@/lib/preview";
import { localizedField } from "@/lib/i18n-helpers";
import { looksLikeHtml, htmlToText, markLinksSponsored, SPONSORED_LINK_REL } from "@/lib/html";
import { markdownToText } from "@/lib/markdown";
import Breadcrumb from "@/components/Breadcrumb";
import MarkdownText from "@/components/MarkdownText";
import { Link } from "@/i18n/navigation";
import { absoluteUrl, jsonLdScript } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";

// Rendered on the first request of each record, then cached (#700). Empty:
// nothing is prerendered at build time, when the backend is not reachable.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const sponsor = await getSponsorPage(slug);

  if (!sponsor) return { title: "Sponsor not found" };

  // Meta / OG want plain text; the stored description may be rich HTML (#270).
  const stored = localizedField(sponsor, "description", locale);
  const description = (looksLikeHtml(stored) ? htmlToText(stored) : markdownToText(stored)) || sponsor.name;

  return {
    title: sponsor.name,
    description,
    // OG image = sponsor logo (RG-229).
    ...(await pageMetadata(locale, `/sponsors/${slug}`, {
      ...(sponsor.logoUrl ? { images: [{ url: sponsor.logoUrl }] } : {}),
    })),
  };
}

export default async function SponsorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("sponsors");
  const sponsor = await getSponsorPage(slug);

  if (!sponsor) notFound();

  const description = localizedField(sponsor, "description", locale);

  const breadcrumbItems = [
    { label: t("home"), href: `/${locale}` },
    { label: t("title"), href: `/${locale}/sponsors` },
    { label: sponsor.name, href: `/${locale}/sponsors/${slug}` },
  ];

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: sponsor.name,
    // Schema.org wants an absolute URL; the stored logo is site-relative.
    ...(sponsor.logoUrl ? { logo: absoluteUrl(sponsor.logoUrl) } : {}),
    ...(sponsor.websiteUrl ? { url: sponsor.websiteUrl } : {}),
    ...(Object.values(sponsor.socialLinks).length > 0
      ? { sameAs: Object.values(sponsor.socialLinks) }
      : {}),
  };

  return (
    <div className="px-6 py-8 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(orgJsonLd) }}
      />
      <div className="mx-auto max-w-6xl">
        <Breadcrumb items={breadcrumbItems} />

        <h1 className="mt-6 text-3xl lg:text-5xl font-bold text-noir">{sponsor.name}</h1>

        {/* Sponsoring this year is the headline fact (#129), so the tier gets a
            badge in the tier's own colour. Past editions stay plain tags below:
            their tier belongs to that year's wall, not to the company today. */}
        {sponsor.tier && (
          <p
            className="mt-4 inline-block rounded-[12px] px-3 py-1 text-sm font-bold text-blanc"
            style={{ backgroundColor: sponsor.tier.color }}
          >
            {t("currentTier", { tier: localizedField(sponsor.tier, "name", locale) })}
          </p>
        )}

        {sponsor.editions.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {sponsor.editions.map((year) => (
              <li key={year}>
                <Link
                  href={`/editions/${year}`}
                  className="rounded-[12px] bg-blanc-casse px-3 py-1 text-sm text-gris hover:text-noir transition-colors"
                >
                  {year}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          {/* Left: description. Rich-text HTML for new content (#270); older
              plain-text descriptions are read as Markdown (#884). */}
          <div>
            {description ? (
              looksLikeHtml(description) ? (
                <div
                  className="article-content text-lg leading-relaxed text-noir"
                  dangerouslySetInnerHTML={{ __html: markLinksSponsored(description) }}
                />
              ) : (
                <MarkdownText text={description} linkRel={SPONSORED_LINK_REL} />
              )
            ) : null}
          </div>

          {/* Right: logo + links */}
          <aside className="space-y-6">
            {sponsor.logoUrl && (
              <div className="relative h-40 w-full rounded-2xl bg-blanc p-6 shadow-card">
                <Image src={sponsor.logoUrl} alt={sponsor.name} fill className="object-contain p-6" sizes="320px" />
              </div>
            )}
            {sponsor.websiteUrl && (
              <a
                href={sponsor.websiteUrl}
                target="_blank"
                rel={SPONSORED_LINK_REL}
                className="block rounded-[12px] bg-bleu px-6 py-3 text-center font-bold text-blanc transition-colors hover:bg-bleu/90"
              >
                {t("visitWebsite")}
              </a>
            )}
            {Object.entries(sponsor.socialLinks).length > 0 && (
              <ul className="flex flex-wrap gap-4">
                {Object.entries(sponsor.socialLinks).map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel={SPONSORED_LINK_REL}
                      className="text-bleu hover:underline capitalize"
                    >
                      {key}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>

        {/* Speakers of this sponsor (RG-226) */}
        {sponsor.speakers.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-6 text-2xl font-bold text-noir">
              {t("speakersOf", { name: sponsor.name })}
            </h2>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {sponsor.speakers.map((sp) => (
                <Link
                  key={sp.slug}
                  href={`/speakers/${sp.slug}`}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <div className="relative h-24 w-24 overflow-hidden rounded-full bg-blanc-casse">
                    {sp.photoUrl ? (
                      <Image src={sp.photoUrl} alt={sp.name} fill className="object-cover" sizes="96px" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-2xl font-bold text-gris">
                        {sp.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <span className="font-bold text-noir group-hover:text-bleu">{sp.name}</span>
                  {sp.company && <span className="text-sm text-gris">{sp.company}</span>}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Job offers to relay (#251). Description is server-sanitized HTML. */}
        {sponsor.jobOffers.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-6 text-2xl font-bold text-noir">{t("jobOffersTitle")}</h2>
            <div className="space-y-4">
              {sponsor.jobOffers.map((offer) => {
                // Show the description in the page locale, falling back to the
                // other language when the translation is missing (#273).
                const description =
                  (locale === "en" ? offer.descriptionEn : offer.descriptionFr) ||
                  offer.descriptionFr ||
                  offer.descriptionEn;
                return (
                <article key={offer.id} className="rounded-2xl border border-gris/15 bg-blanc p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-noir">{offer.title}</h3>
                  {description && (
                    <div
                      className="article-content mt-2 text-sm text-gris"
                      dangerouslySetInnerHTML={{ __html: markLinksSponsored(description) }}
                    />
                  )}
                  <a
                    href={offer.url}
                    target="_blank"
                    rel={SPONSORED_LINK_REL}
                    className="mt-3 inline-block font-bold text-bleu hover:underline"
                  >
                    {t("jobOfferCta")} →
                  </a>
                </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/site.config";
import { phoneHref, whatsappHref } from "@/lib/links";
import { withBase } from "@/lib/assetPath";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactPanel } from "@/components/ContactPanel";
import { EnquiryForm } from "@/components/EnquiryForm";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const homeServices = business.services.filter((service) => service.showOnHome);
  const homeGallery = business.gallery.items.filter((item) => item.showOnHome);

  return (
    <>
      <section
        id="hero"
        className="relative min-h-[88svh] flex items-center justify-center overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          {[business.hero.image, "/images/floral-stage.jpg", "/images/light-corridor.jpg"].map((src, index) => (
            <div key={src} className="slide absolute inset-0" aria-hidden={index > 0}>
              <Photo
                src={src}
                alt={index === 0 ? business.hero.imageAlt : ""}
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/55 to-forest-deep/90" />
        </div>
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-20 text-center flex flex-col items-center">
          <p className="ornament font-label text-label-lg text-accent-light mb-6">{business.hero.eyebrow}</p>
          <h1 className="font-headline text-[40px] leading-[1.15] md:text-[64px] lg:text-[76px] text-ivory-light font-semibold mb-6 text-balance">
            {business.hero.title.split(" in ")[0]}
            <em className="block text-accent-light font-medium">in {business.hero.title.split(" in ")[1]}</em>
          </h1>
          <p className="font-body text-body-lg text-ivory-light/90 max-w-2xl mb-10 text-pretty">
            {business.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <ButtonLink href={whatsappHref(business.whatsappMessages.plan)} variant="gold" className="w-full sm:w-auto">
              <Icon name="chat" />
              {business.cta.planEvent}
            </ButtonLink>
            <ButtonLink href="#portfolio" variant="ghost" className="w-full sm:w-auto">
              {business.cta.exploreWork}
            </ButtonLink>
          </div>
        </div>
      </section>

      <dl className="bg-festive text-center text-ivory-light grid grid-cols-3 gap-2 px-4 py-8">
        {[
          [String(business.since), "Serving since"],
          [String(business.services.length), "Services in one place"],
          ["Gonda", "Khargupur and nearby"],
        ].map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse justify-start">
            <dt className="font-body text-body-sm text-ivory-light/85">{label}</dt>
            <dd className="font-headline text-headline-md md:text-display-lg text-accent-light font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <section id="about" className="py-20 lg:py-28 bg-ivory-light border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="font-label text-label-sm text-accent mb-3">
                {business.philosophy.eyebrow}
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-headline-lg lg:text-display-lg text-forest-dark font-bold leading-tight mb-6 text-balance">
                {business.philosophy.title}
              </h2>
              <div className="space-y-4 font-body text-body-md text-charcoal-muted leading-relaxed mb-8">
                {business.philosophy.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="pt-2 border-t border-border-soft flex items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  {business.philosophy.highlights.map((item, index) => (
                    <div key={item.title} className="flex items-center gap-6">
                      {index > 0 ? <span className="w-px h-8 bg-border-soft" /> : null}
                      <div>
                        <p className="font-headline text-headline-sm text-forest-dark font-bold">
                          {item.title}
                        </p>
                        <p className="font-body text-body-sm text-charcoal-muted">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 font-label text-label-lg text-forest-dark hover:text-accent transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {business.cta.aboutUs}
                  <Icon name="arrow_forward" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative rounded-lg overflow-hidden border border-border-soft shadow-md bg-forest-deep group h-[450px]">
                <Photo
                  src={business.philosophy.image}
                  alt={business.philosophy.imageAlt}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-subtle"
                />
                <div className="absolute bottom-0 inset-x-0 bg-forest-deep/95 p-6 text-ivory-light border-t border-border-dark">
                  <p className="font-headline text-headline-sm font-semibold">
                    {business.philosophy.captionTitle}
                  </p>
                  <p className="font-body text-body-sm text-ivory-light/90 mt-1">
                    {business.philosophy.captionBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 lg:py-28 bg-beige-subtle border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow={business.servicesIntro.eyebrow}
            title={business.servicesIntro.title}
            intro={business.servicesIntro.intro}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeServices.map((service) => (
              <Link
                key={service.id}
                href="/services"
                className="group relative block aspect-[4/5] overflow-hidden rounded-t-[160px] rounded-b-xl border-4 border-white shadow-lg bg-forest-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Photo
                  src={service.image}
                  alt={service.imageAlt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-subtle group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep via-forest-deep/80 to-transparent px-5 pb-6 pt-24 text-center text-ivory-light">
                  <h3 className="font-headline text-headline-md font-bold text-accent-light">{service.cardTitle}</h3>
                  <p className="font-body text-body-sm text-ivory-light/90 mt-1">{service.cardSummary}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 p-6 rounded-lg bg-ivory-light border border-border-soft flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Icon name="verified" className="text-accent" />
              <p className="font-body text-body-md text-forest-dark font-bold">
                {business.serviceExtras.text}
              </p>
            </div>
            <Link
              href="/contact"
              className="font-label text-label-lg text-accent hover:text-forest-dark transition-colors inline-flex items-center gap-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {business.cta.enquireCustom}
              <Icon name="arrow_forward" />
            </Link>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-20 lg:py-28 bg-ivory-light border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-6">
          <GalleryGrid
            variant="home"
            items={homeGallery}
            filters={business.gallery.homeFilters}
            header={
              <div>
                <span className="font-label text-label-sm text-accent mb-2 block">
                  {business.gallery.homeEyebrow}
                </span>
                <h2 className="font-headline text-display-lg-mobile md:text-headline-lg lg:text-display-lg text-forest-dark font-bold text-balance">
                  {business.gallery.homeTitle}
                </h2>
              </div>
            }
          />
          <p className="font-body text-body-sm text-charcoal-muted text-center mt-8 italic">
            {business.gallery.homeNote}
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href={whatsappHref(business.whatsappMessages.quote)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-whatsapp-green text-charcoal font-label text-label-lg shadow-md hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Icon name="chat" />
              {business.cta.whatsappBar}
            </a>
          </div>
        </div>
      </section>

      <section id="videos" className="py-20 lg:py-28 bg-beige-subtle border-b border-border-soft">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading eyebrow={business.videos.eyebrow} title={business.videos.title} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {business.videos.items.map((video) => (
              <figure key={video.src}>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={withBase(video.poster)}
                  src={withBase(video.src)}
                  aria-label={video.title}
                  className="w-full aspect-[9/16] rounded-lg bg-forest-deep object-cover"
                />
                <figcaption className="mt-3 text-center font-body text-body-md font-bold text-forest-dark">
                  {video.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-festive text-ivory-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow={business.promises.eyebrow}
            title={business.promises.title}
            intro={business.promises.intro}
            tone="dark"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {business.promises.items.map((item) => (
              <article
                key={item.title}
                className="p-8 rounded-lg bg-forest-dark/80 border border-border-dark flex flex-col"
              >
                <div className="w-12 h-12 rounded-full bg-accent/20 text-accent-light flex items-center justify-center mb-6">
                  <Icon name={item.icon} />
                </div>
                <h3 className="font-headline text-headline-sm font-bold mb-2">{item.title}</h3>
                <p className="font-body text-body-md text-ivory-light/80 leading-relaxed">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-ivory-light border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow={business.steps.eyebrow}
            title={business.steps.title}
            intro={business.steps.intro}
          />
          <ol className="festive grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {business.steps.items.map((step) => (
              <li
                key={step.number}
                className="p-8 rounded-lg bg-beige-subtle border border-border-soft flex flex-col"
              >
                <span className="font-headline text-display-lg text-accent font-bold mb-4">
                  {step.number}
                </span>
                <h3 className="font-headline text-headline-xs text-forest-dark font-bold mb-2 text-balance">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-charcoal-muted leading-relaxed text-pretty">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative py-24 lg:py-32 bg-forest-deep overflow-hidden">
        <div className="absolute inset-0">
          <div className="relative h-full w-full">
          <Photo
            src={business.finalCta.image}
            alt={business.finalCta.imageAlt}
            sizes="100vw"
            className="object-cover object-center"
          />
          </div>
          <div className="absolute inset-0 bg-forest-deep/90" />
        </div>
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
          <p className="inline-block px-4 py-1.5 rounded-full border border-accent-light/40 bg-forest-dark/80 text-accent-light font-label text-label-sm mb-6">
            {business.finalCta.eyebrow}
          </p>
          <h2 className="font-headline text-display-xl-mobile md:text-headline-lg lg:text-display-lg text-ivory-light font-bold mb-6 text-balance">
            {business.finalCta.title}
          </h2>
          <p className="font-body text-body-lg text-ivory-light/90 max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
            {business.finalCta.body}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ButtonLink
              href={whatsappHref(business.whatsappMessages.quote)}
              variant="gold"
              className="w-full sm:w-auto"
            >
              <Icon name="chat" />
              {business.cta.enquireWhatsapp}
            </ButtonLink>
            <ButtonLink href={phoneHref()} variant="ghost" className="w-full sm:w-auto">
              <Icon name="call" />
              {business.cta.callNow}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 lg:py-28 bg-beige-subtle">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow={business.homeContact.eyebrow}
            title={business.homeContact.title}
            intro={business.homeContact.intro}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <ContactPanel tone="home" />
            </div>
            <div className="lg:col-span-7">
              <EnquiryForm copy={business.forms.home} tone="ivory" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

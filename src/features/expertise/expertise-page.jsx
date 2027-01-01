import Image from 'next/image';
import Link from 'next/link';
import { SiteNav } from '@/components/layout/site-nav';
import { Footer } from '@/components/layout/footer';
import './expertise-page.css';

const SITE_URL = 'https://zxi.ae';
const LOGO = { src: '/zxi_dubailogo_black.svg', width: 220, height: 80 };

export function buildExpertiseMetadata(page) {
  const { path, seoTitle, seoDescription, keywords, ogTitle, ogDescription, hero } = page;
  return {
    title: seoTitle,
    description: seoDescription,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: ogTitle || seoTitle,
      description: ogDescription || seoDescription,
      images: [
        {
          url: hero.image,
          width: 1600,
          height: 900,
          alt: hero.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle || seoTitle,
      description: ogDescription || seoDescription,
      images: [hero.image],
    },
  };
}

export function ExpertisePageView({ page }) {
  const pageUrl = `${SITE_URL}${page.path}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.seoTitle,
        description: page.seoDescription,
        inLanguage: 'en-AE',
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: page.serviceName || page.hero.title,
        description: page.seoDescription,
        url: pageUrl,
        image: `${SITE_URL}${page.hero.image}`,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: [
          { '@type': 'City', name: 'Dubai' },
          { '@type': 'Country', name: 'United Arab Emirates' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <SiteNav logo={LOGO} />

      <main id="main" className="min-h-screen bg-[#f6f5f1] text-neutral-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        {/* Hero */}
        <header className="relative min-h-[680px] h-[88svh] overflow-hidden bg-neutral-950 text-white" data-hero>
          <Image
            src={page.hero.image}
            alt={page.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.78)_0%,rgba(0,0,0,.42)_60%,rgba(0,0,0,.16)_100%)]" />
          <div className="relative z-10 flex h-full max-w-[1600px] mx-auto items-end px-6 pb-12 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
            <div className="max-w-3xl">
              <p className="mb-4 sm:mb-5 text-[11px] sm:text-xs uppercase tracking-[.26em] text-white/75 font-medium">
                {page.hero.eyebrow || 'ZXI Interiors & Contracting · Dubai'}
              </p>
              <h1 className="text-[32px] sm:text-[42px] lg:text-[55px] font-normal tracking-[-0.025em] leading-[1.14] text-white">
                {page.hero.title}
              </h1>
              <p className="mt-5 sm:mt-6 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base font-light">
                {page.hero.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={page.hero.primaryCta.href}
                  className="inline-flex items-center gap-6 bg-[#E8DDCC] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#DCD0BE]"
                >
                  {page.hero.primaryCta.label} <span aria-hidden="true">↗</span>
                </Link>
                {page.hero.secondaryCta && (
                  <Link
                    href={page.hero.secondaryCta.href}
                    className="inline-flex items-center gap-5 border border-white/40 px-6 py-4 text-[11px] font-medium uppercase tracking-[.16em] text-white transition-colors hover:bg-white/10"
                  >
                    {page.hero.secondaryCta.label} <span aria-hidden="true">↗</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Intro / Overview */}
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <section className="py-14 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-12 border-b border-neutral-300" aria-labelledby="expertise-intro-title">
            <div className="lg:col-span-4 mb-6 lg:mb-0">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                {page.intro.eyebrow}
              </p>
              <h2
                id="expertise-intro-title"
                className="mt-4 text-3xl sm:text-4xl font-normal tracking-[-.035em] leading-[1.15] text-neutral-900"
              >
                {page.intro.title}
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 text-sm sm:text-base leading-relaxed text-neutral-600">
              {page.intro.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </section>

          {/* Primary Capabilities / Solutions */}
          <section className="py-14 sm:py-20" aria-labelledby="expertise-solutions-title">
            <div className="mb-10 sm:mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                  {page.solutions.eyebrow}
                </p>
                <h2
                  id="expertise-solutions-title"
                  className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
                >
                  {page.solutions.title}
                </h2>
                {page.solutions.description && (
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
                    {page.solutions.description}
                  </p>
                )}
              </div>
              {page.solutions.cta && (
                <Link
                  href={page.solutions.cta.href}
                  prefetch={false}
                  className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.16em] text-neutral-900 hover:text-neutral-600 transition-colors shrink-0"
                >
                  {page.solutions.cta.label} <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>

            <ol className="expertise-index">
              {page.solutions.items.map((item) => (
                <li key={item.title}>
                  {item.href ? (
                    <Link href={item.href} prefetch={false} className="expertise-index-row expertise-index-link">
                      <h3 className="expertise-index-title">{item.title}</h3>
                      <p className="expertise-index-description">{item.text}</p>
                      <span className="expertise-index-arrow" aria-hidden="true">↗</span>
                    </Link>
                  ) : (
                    <div className="expertise-index-row expertise-reason-row">
                      <h3 className="expertise-index-title">{item.title}</h3>
                      <div className="expertise-index-description">
                        <p>{item.text}</p>
                        {item.bullets && (
                          <ul className="mt-3 space-y-1.5 list-disc pl-5 text-neutral-600">
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Architectural Feature Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 bg-[#282722] text-[#f3f1eb]">
          <div className="relative lg:col-span-6 min-h-[380px] sm:min-h-[520px]">
            <Image
              src={page.featureSplit.image}
              alt={page.featureSplit.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
            <p className="text-[10px] uppercase tracking-[.24em] text-[#f3f1eb]/60">
              {page.featureSplit.eyebrow}
            </p>
            <h2 className="mt-5 text-2xl sm:text-3xl lg:text-4xl font-light leading-[1.2] tracking-[-.03em] text-[#f3f1eb]">
              {page.featureSplit.title}
            </h2>
            <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#f3f1eb]/75">
              {page.featureSplit.description}
            </p>
            {page.featureSplit.bullets && (
              <ul className="mt-6 max-w-lg space-y-2 text-sm text-[#f3f1eb]/80 list-disc pl-5">
                {page.featureSplit.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            <div className="mt-8">
              <Link
                href={page.featureSplit.cta.href}
                className="inline-flex items-center gap-6 bg-[#E8DDCC] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#DCD0BE]"
              >
                {page.featureSplit.cta.label} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Process / Project Scope */}
        <section className="border-b border-neutral-300 bg-[#efede6]" aria-labelledby="expertise-process-title">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 mb-10 lg:mb-0">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                {page.process.eyebrow}
              </p>
              <h2
                id="expertise-process-title"
                className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
              >
                {page.process.title}
              </h2>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-neutral-600">
                {page.process.description}
              </p>
              <div className="mt-8">
                <Link
                  href={page.process.cta.href}
                  className="inline-flex items-center gap-6 bg-[#282722] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#f3f1eb] transition-colors hover:bg-neutral-800"
                >
                  {page.process.cta.label} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-7 border-t border-neutral-400/60 divide-y divide-neutral-300">
              {page.process.steps.map((step, index) => (
                <li key={step.title} className="py-6 sm:py-7 flex gap-5 items-baseline">
                  <span className="text-xs font-medium tracking-[.16em] text-neutral-500 tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-normal tracking-[-.03em] text-neutral-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Secondary Spaces / Categories & Renovation */}
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <section className="py-14 sm:py-20 border-b border-neutral-300" aria-labelledby="expertise-sectors-title">
            <div className="mb-10 sm:mb-12 max-w-3xl">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                {page.sectors.eyebrow}
              </p>
              <h2
                id="expertise-sectors-title"
                className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
              >
                {page.sectors.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
                {page.sectors.description}
              </p>
            </div>

            <ol className="expertise-index">
              {page.sectors.items.map((item) => (
                <li key={item.title} className="expertise-index-row expertise-reason-row">
                  <h3 className="expertise-index-title">{item.title}</h3>
                  <p className="expertise-index-description">{item.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Optional Detail / Renovation Section */}
          {page.detailSection && (
            <section className="py-14 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-12 border-b border-neutral-300" aria-labelledby="expertise-detail-title">
              <div className="lg:col-span-5 mb-8 lg:mb-0">
                <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                  {page.detailSection.eyebrow}
                </p>
                <h2
                  id="expertise-detail-title"
                  className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-.035em] leading-[1.12] text-neutral-900"
                >
                  {page.detailSection.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-600">
                  {page.detailSection.description}
                </p>
                {page.detailSection.cta && (
                  <div className="mt-7">
                    <Link
                      href={page.detailSection.cta.href}
                      className="inline-flex items-center gap-4 border border-neutral-900 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[.16em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
                    >
                      {page.detailSection.cta.label} <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                )}
              </div>
              <div className="lg:col-span-7">
                {page.detailSection.lead && (
                  <p className="mb-5 text-sm sm:text-base leading-relaxed text-neutral-600">
                    {page.detailSection.lead}
                  </p>
                )}
                {page.detailSection.bullets && (
                  <ul className="border-t border-neutral-300 divide-y divide-neutral-300">
                    {page.detailSection.bullets.map((bullet) => (
                      <li key={bullet} className="py-4 text-sm sm:text-base text-neutral-800">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
                {page.detailSection.note && (
                  <p className="mt-5 text-sm leading-relaxed text-neutral-600">
                    {page.detailSection.note}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Featured Projects & Helpful Links */}
          <section className="py-14 sm:py-20 border-b border-neutral-300" aria-labelledby="expertise-projects-title">
            <div className="mb-10 sm:mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                  {page.projectsSection.eyebrow}
                </p>
                <h2
                  id="expertise-projects-title"
                  className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-.035em] leading-[1.1] text-neutral-900"
                >
                  {page.projectsSection.title}
                </h2>
              </div>
              <Link
                href="/projects"
                prefetch={false}
                className="inline-flex items-center gap-4 bg-[#E8DDCC] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#DCD0BE] shrink-0"
              >
                Explore All Projects <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <ol className="expertise-index expertise-projects">
              {page.projectsSection.items.map((project) => (
                <li key={project.title}>
                  <Link href={project.href} prefetch={false} className="expertise-project-row expertise-index-link">
                    <span className="expertise-project-image">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 640px) 35vw, (max-width: 1024px) 28vw, 300px"
                        className="object-cover"
                        unoptimized={project.unoptimized}
                      />
                    </span>
                    <span className="expertise-project-info">
                      <span className="expertise-project-meta">
                        {project.category} · {project.location}
                      </span>
                      <span className="expertise-index-title">{project.title}</span>
                    </span>
                    <span className="expertise-index-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ol>

            {page.relatedLinks?.length > 0 && (
              <div className="mt-12 pt-10 border-t border-neutral-300">
                <p className="mb-5 text-[10px] uppercase tracking-[.24em] text-neutral-500">
                  Explore further
                </p>
                <ul className="expertise-index expertise-packages">
                  {page.relatedLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false} className="expertise-index-row expertise-index-link">
                        <span className="expertise-index-title">{link.title}</span>
                        <span className="expertise-index-description">{link.subtitle}</span>
                        <span className="expertise-index-arrow" aria-hidden="true">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* FAQs */}
          <section className="py-14 sm:py-20 lg:grid lg:grid-cols-12 lg:gap-12" aria-labelledby="expertise-faq-title">
            <div className="lg:col-span-4 mb-8 lg:mb-0">
              <p className="text-[10px] uppercase tracking-[.24em] text-neutral-500">
                Good to know
              </p>
              <h2
                id="expertise-faq-title"
                className="mt-3 text-3xl sm:text-4xl font-normal tracking-[-.035em] leading-[1.12] text-neutral-900"
              >
                {page.faqTitle || 'Frequently asked questions.'}
              </h2>
              {page.faqSubtitle && (
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                  {page.faqSubtitle}
                </p>
              )}
            </div>

            <div className="lg:col-span-8 border-t border-neutral-300 divide-y divide-neutral-300">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="group py-5 sm:py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="text-base sm:text-lg font-normal text-neutral-900">
                      {faq.question}
                    </span>
                    <span
                      className="text-xl leading-none text-neutral-500 transition-transform duration-200 group-open:rotate-45 shrink-0"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-6 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Closing CTA Banner */}
          <section className="mb-10 flex flex-col gap-8 bg-[#E8DDCC] px-6 py-10 text-[#282722] border border-[#D4C8B9] rounded-none sm:mb-16 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:py-14">
            <div className="max-w-xl">
              <p className="text-[10px] uppercase tracking-[.24em] text-[#5C574E] font-semibold">
                {page.closingCta.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl tracking-[-.045em] text-[#282722] sm:text-4xl">
                {page.closingCta.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C574E]">
                {page.closingCta.description}
              </p>
              <p className="mt-4 text-xs text-[#5C574E]">
                Email: <a href="mailto:info@zxi.ae" className="underline hover:text-[#282722]">info@zxi.ae</a> · Phone:{' '}
                <a href="tel:+971565499766" className="underline hover:text-[#282722]">+971 56 549 9766</a>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={page.closingCta.primaryCta.href}
                className="inline-flex w-fit items-center gap-6 border-0 bg-[#282722] px-6 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#F5F0E7] transition-colors hover:bg-neutral-800"
              >
                {page.closingCta.primaryCta.label} <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="tel:+971565499766"
                className="inline-flex w-fit items-center gap-4 border border-[#282722]/30 bg-[#F5F0E7] px-5 py-4 text-[11px] font-semibold uppercase tracking-[.16em] text-[#282722] transition-colors hover:bg-[#F7F3ED]"
              >
                Call Us
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer logo={LOGO} />
    </>
  );
}

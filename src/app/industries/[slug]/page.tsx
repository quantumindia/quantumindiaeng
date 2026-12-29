import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getIndustryBySlug, industries } from "@/data/industries";
import { services } from "@/data/pages";
import { products } from "@/data/products";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  return {
    title: industry?.name ?? "Industry",
    description: industry?.description,
  };
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relevantProducts = products.filter((product) =>
    product.industries.some(
      (name) => name.toLowerCase() === industry.name.toLowerCase(),
    ),
  );
  const enquiryHref = `/contact?product=${encodeURIComponent(industry.name)}#enquiry`;

  return (
    <main>
      <section className="bg-white">
        <div className="page-gutter mx-auto max-w-[1440px] pt-7 sm:pt-8">
          <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-orange-600">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={13} />
              </li>
              <li>
                <Link href="/industries" className="hover:text-orange-600">
                  Industries
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={13} />
              </li>
              <li aria-current="page" className="text-navy-950">
                {industry.name}
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-8 py-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="eyebrow">Industry applications</span>
              <h1 className="premium-industry-title mt-4 text-navy-950">
                {industry.name}
              </h1>
            </div>
            <p className="premium-industry-body max-w-xl text-steel-700">
              {industry.description}
            </p>
          </div>
        </div>
      </section>

      <section className="relative h-[320px] overflow-hidden sm:h-[400px] lg:h-[480px]">
        <Image
          src={industry.image}
          alt={
            industry.slug === "food-beverage"
              ? "Food and beverage processing industry and production facility."
              : `${industry.name} industrial application`
          }
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/25 via-transparent to-navy-950/10" />
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <span className="eyebrow">Industry overview</span>
            <h2 className="premium-industry-heading mt-4 text-navy-950">
              Built around the operating environment.
            </h2>
          </div>
          <div>
            <p className="premium-industry-body text-steel-700">
              {industry.overview}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-14 text-white sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <span className="eyebrow text-orange-300">Typical challenges</span>
              <h2 className="premium-industry-heading mt-4 text-white">
                Conditions that shape product selection.
              </h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {industry.challenges.map((challenge, index) => (
                <li
                  key={challenge}
                  className="flex min-h-20 items-start gap-4 border-t border-white/20 pt-4"
                >
                  <span className="text-xs font-semibold text-orange-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-7 text-white/90">
                    {challenge}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Solution areas</span>
            <h2 className="premium-industry-heading mt-4 text-navy-950">
              Equipment focus for this industry.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {industry.solutionAreas.map((area, index) => (
              <article
                key={area.title}
                className="rounded-lg border border-steel-200 bg-white p-6 sm:p-8"
              >
                <span className="text-xs font-semibold text-orange-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-950">
                  {area.title}
                </h3>
                <p className="premium-industry-body mt-2 text-steel-700">
                  {area.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 border-t border-steel-200 pt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-steel-500">
              Typical applications
            </span>
            <ul className="mt-4 flex flex-wrap gap-2">
              {industry.applications.map((application) => (
                <li
                  key={application}
                  className="rounded-md border border-steel-200 bg-paper px-4 py-2 text-sm font-semibold text-navy-950"
                >
                  {application}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Product catalogue</span>
              <h2 className="premium-industry-heading mt-4 text-navy-950">
                Products listed for {industry.name}.
              </h2>
              <p className="mt-4 text-sm leading-7 text-steel-700">
                These catalogue records include this industry in their existing
                application data.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-950 hover:text-orange-600"
            >
              Browse all products <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {relevantProducts.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relevantProducts.slice(0, 6).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group flex h-full flex-col rounded-lg border border-steel-200 bg-white p-5 transition-colors hover:border-orange-400"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-orange-600">
                      {product.brand} · {product.category}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-navy-950">
                      {product.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-steel-700">
                      {product.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-navy-950 group-hover:text-orange-600">
                      View product <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-lg border border-steel-200 bg-white p-5 text-sm text-steel-700">
              No catalogue products are currently tagged for this industry.
              Discuss the application requirements with our team.
            </p>
          )}
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-6 rounded-lg border border-steel-200 bg-gradient-to-r from-navy-950/[0.06] to-navy-950/[0.02] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Industry enquiry</span>
              <h2 className="mt-3 text-2xl font-semibold text-navy-950">
                Discuss your {industry.name.toLowerCase()} application.
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-700">
                Share the operating conditions, equipment duty and product
                requirements with our team.
              </p>
            </div>
            <Link href={enquiryHref} className="button-primary shrink-0">
              Request an enquiry <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { companyDetails } from "@/data/company";
import { services } from "@/data/pages";
import { withPublicBasePath } from "@/lib/public-path";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Quantum India Engineering, steam engineering, process support and flow-control solutions.",
};

const auditJourney = [
  "Steam system audit",
  "Leak and loss identification",
  "Energy-saving opportunities",
  "Condensate recovery",
  "Preventive maintenance",
  "Annual Maintenance Contract",
];

const workSteps = [
  ["01", "Understand requirements", "Review the process duty, operating conditions and project priorities."],
  ["02", "Technical review", "Assess application requirements and equipment suitability."],
  ["03", "Select and coordinate", "Coordinate the product, specifications and supply information."],
  ["04", "Support operations", "Assist with commissioning follow-up and technical requirements."],
];

export default function AboutPage() {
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
              <li aria-current="page" className="text-navy-950">
                About Us
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-8 py-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="max-w-3xl">
              <span className="eyebrow">About Quantum India Engineering</span>
              <h1 className="mt-4 text-[clamp(2.25rem,4.6vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.055em] text-navy-950">
                Engineering support for steam and process systems.
              </h1>
            </div>
            <p className="max-w-xl text-sm leading-7 text-steel-700 lg:pb-2 sm:text-base sm:leading-8">
              Quantum India Engineering helps industrial teams review steam,
              valve and process requirements with a practical focus on reliability,
              efficiency and application suitability.
            </p>
          </div>
        </div>
      </section>

      <section className="relative h-[320px] overflow-hidden sm:h-[400px] lg:h-[480px]">
        <Image
          src={withPublicBasePath("/images/site/process-plant.jpg")}
          alt="Industrial process plant with piping and flow-control equipment"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/35 via-transparent to-navy-950/10" />
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-navy-950 sm:text-4xl">
              Practical product knowledge, applied to the process.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <p className="text-sm leading-7 text-steel-700 sm:text-base">
              We work with industrial teams to understand process duties,
              operating conditions and equipment requirements before coordinating
              suitable valve and steam-system options.
            </p>
            <p className="text-sm leading-7 text-steel-700 sm:text-base">
              Our support covers application review, technical coordination,
              product supply enquiries and available product documentation â€”
              keeping recommendations linked to the real operating requirement.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-14 text-white sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <span className="eyebrow text-orange-300">From Steam Audit to AMC</span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                Support across the steam-system lifecycle.
              </h2>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {auditJourney.map((step, index) => (
                <li
                  key={step}
                  className="flex min-h-16 items-center gap-4 border-t border-white/20 pt-4"
                >
                  <span className="text-xs font-semibold text-orange-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold leading-6 text-white/90">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">How we work</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-navy-950 sm:text-4xl">
              A clear four-step engineering process.
            </h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {workSteps.map(([number, title, description]) => (
              <li
                key={number}
                className="rounded-lg border border-steel-200 bg-white p-6"
              >
                <span className="text-xs font-semibold text-orange-600">
                  {number}
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Engineering capabilities</span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-navy-950 sm:text-4xl">
                Support shaped around the application.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy-950 hover:text-orange-600"
            >
              View all services <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <li
                key={service.id}
                className="rounded-lg border border-steel-200 bg-white p-5 sm:p-6"
              >
                <span className="text-xs font-semibold text-orange-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy-950">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <span className="eyebrow">ARI Armaturen</span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-navy-950 sm:text-4xl">
                Industrial valve and steam-system products.
              </h2>
              <div className="mt-6 flex h-20 items-center rounded-lg border border-steel-200 bg-white px-6">
                <Image
                  src={withPublicBasePath("/partners/ari-logo.svg")}
                  alt="ARI Armaturen"
                  width={220}
                  height={70}
                  sizes="220px"
                  className="h-14 w-auto object-contain"
                />
              </div>
            </div>
            <div>
              <p className="text-sm leading-7 text-steel-700 sm:text-base sm:leading-8">
                ARI Armaturen products cover control valves, steam traps,
                safety valves, strainers and pressure-reducing valves for steam
                and process applications. Selection depends on medium,
                pressure, temperature, connection type and the required duty.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Steam traps",
                  "Control valves",
                  "Safety valves",
                  "Strainers",
                  "Pressure-reducing valves",
                  "Process valve applications",
                ].map((item) => (
                  <li
                    key={item}
                    className="border-t border-steel-200 pt-3 text-sm font-semibold text-navy-950"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/brands"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-orange-600"
              >
                View the ARI product portfolio
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Rotex product support</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-navy-950 sm:text-4xl">
              Three essentials for confident product support.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                "01",
                "Genuine Products",
                "Confirm the exact model, series and supporting product documentation for every supply requirement.",
              ],
              [
                "02",
                "Valid Warranty",
                "Warranty coverage and commercial terms are confirmed against the applicable product supply arrangement.",
              ],
              [
                "03",
                "Engineering Support",
                "Technical coordination helps clarify selection, interface and application requirements before purchase.",
              ],
            ].map(([number, title, description]) => (
              <article
                key={title}
                className="rounded-lg border border-steel-200 bg-white p-6 sm:p-8"
              >
                <span className="text-xs font-semibold text-orange-600">
                  {number}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-6 rounded-lg border border-steel-200 bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Contact</span>
              <h2 className="mt-3 text-2xl font-semibold text-navy-950">
                Discuss a steam or process application.
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-700">
                Contact {companyDetails.name} through the team page or direct
                phone and email details.
              </p>
            </div>
            <Link
              href="/contact#enquiry"
              className="button-primary shrink-0"
            >
              Make an enquiry <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

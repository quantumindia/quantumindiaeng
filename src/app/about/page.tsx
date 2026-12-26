import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShieldCheck, Wrench, Zap } from "lucide-react";
import { companyDetails } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Quantum India Engineering, steam system support and process engineering services.",
};

const auditSteps = [
  "Steam system audit",
  "Steam leakage identification",
  "Energy-saving opportunities",
  "Condensate recovery",
  "Preventive maintenance",
  "Annual Maintenance Contract (AMC)",
];

const workSteps = [
  ["01", "Understand Customer Requirements", "Review process duties, operating conditions and project priorities."],
  ["02", "Technical Review and Application Assessment", "Assess equipment selection, specifications and application suitability."],
  ["03", "Product Selection and Supply Coordination", "Coordinate the selected product, documentation and supply requirements."],
  ["04", "After-Sales Engineering Support", "Support commissioning follow-up, maintenance planning and technical queries."],
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-white">
        <div className="page-gutter mx-auto max-w-[1440px] pt-7 sm:pt-8">
          <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li aria-current="page" className="text-navy-950">About Us</li>
            </ol>
          </nav>
          <div className="max-w-3xl py-10 sm:py-12">
            <span className="eyebrow">About Quantum India Engineering</span>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.045em] text-navy-950">
              Engineering support for steam, valves and process systems.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-steel-700 sm:text-lg sm:leading-8">
              Quantum India Engineering provides industrial steam engineering,
              process automation and product support for reliable, efficient
              plant operations.
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter pb-14 pt-10 sm:pb-20 sm:pt-12">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950">
              From system understanding to practical engineering support.
            </h2>
            <p className="mt-5 text-sm leading-7 text-steel-700 sm:text-base">
              We work with industrial teams to understand process duties,
              operating conditions and equipment requirements. Our support covers
              steam-system review, valve and flow-control selection, technical
              coordination, product supply and application follow-up.
            </p>
          </div>
          <div className="rounded-lg border border-steel-200 bg-paper p-6 sm:p-8">
            <span className="eyebrow">Core focus</span>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Steam systems", "Process heating, condensate and utility-system support."],
                ["Valves", "Control, isolation, safety, pressure regulation and strainers."],
                ["Automation", "Process control and engineering coordination."],
              ].map(([title, description]) => (
                <article key={title} className="rounded-md border border-steel-200 bg-white p-4">
                  <h3 className="text-sm font-bold text-navy-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-steel-700">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">From Steam Audit to AMC</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950">
              Lifecycle support for steam and utility systems.
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {auditSteps.map((step, index) => (
              <li key={step} className="flex min-h-[120px] items-start gap-4 rounded-lg border border-steel-200 bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-950 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-2 text-sm font-bold leading-6 text-navy-950">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">How We Work</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950">
              A clear four-step engineering process.
            </h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {workSteps.map(([number, title, description]) => (
              <li key={number} className="rounded-lg border border-steel-200 bg-white p-6">
                <span className="text-xs font-extrabold text-orange-600">{number}</span>
                <h3 className="mt-4 text-base font-bold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel-700">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy-950 py-14 text-white sm:py-20">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <span className="eyebrow text-orange-300">ARI Armaturen</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em]">
                Industrial valve and steam-system products.
              </h2>
            </div>
            <div>
              <p className="text-sm leading-7 text-white/75 sm:text-base">
                ARI Armaturen products cover control valves, steam traps, safety
                valves, strainers and pressure-reducing valves for demanding
                steam and process applications. Product selection depends on
                medium, pressure, temperature, connection type and duty.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Control valves", "Steam traps", "Safety valves", "Strainers", "Pressure-reducing valves"].map((item) => (
                  <li key={item} className="border-t border-white/20 pt-3 text-sm font-semibold text-white/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="page-gutter py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Rotex</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-navy-950">
              Professional support across fluid-control products.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [ShieldCheck, "Genuine Products", "Access to documented, identifiable fluid-control products."],
              [Zap, "Valid Warranty", "Warranty terms confirmed from the applicable supply arrangement."],
              [Wrench, "Engineering Support", "Technical coordination for selection and application requirements."],
            ].map(([Icon, title, description]) => {
              const BenefitIcon = Icon as typeof ShieldCheck;
              return (
                <article key={title as string} className="rounded-lg border border-steel-200 bg-white p-6 sm:p-8">
                  <BenefitIcon size={24} className="text-orange-600" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-bold text-navy-950">{title as string}</h3>
                  <p className="mt-2 text-sm leading-6 text-steel-700">{description as string}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="page-gutter mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-6 rounded-lg border border-steel-200 bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Contact</span>
              <h2 className="mt-3 text-2xl font-bold text-navy-950">
                Discuss a steam or process application.
              </h2>
              <p className="mt-3 text-sm leading-6 text-steel-700">
                Contact {companyDetails.name} through the team page or direct
                phone and email details.
              </p>
            </div>
            <Link href="/contact#enquiry" className="button-primary shrink-0">
              Make an enquiry <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

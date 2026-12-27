"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { withPublicBasePath } from "@/lib/public-path";

const assemblyExamples = [
  {
    label: "STEVI Smart + limit switch",
    kicker: "Pneumatic control valve + limit switch",
    title: "ARI-STEVI Smart with limit switch, solenoid & F&R",
    description:
      "The ARI-STEVI Smart control valve arrives with its pneumatic actuator fitted to the valve body. Its required accessories can then be coordinated, including a limit switch enclosure, solenoid valve and filter-regulator.",
    detail:
      "The limit switch reports the valve OPEN/CLOSED position, the solenoid controls the actuator air feed, and the filter-regulator conditions the instrument-air supply. Connections and tubing can be configured to the customer requirement.",
    checklist: [
      "Limit switch, solenoid valve and filter-regulator coordinated per requirement",
      "Air lines arranged with suitable tubing and fittings",
      "Function and QC requirements confirmed before dispatch",
    ],
    images: [
      {
        src: withPublicBasePath("/images/assembly/control-valve-detail-qc.jpg"),
        alt: "Assembled control valve with limit switch and solenoid",
        caption: "Actuator, limit switch and solenoid",
      },
      {
        src: withPublicBasePath("/images/assembly/control-valve-pair-closeup.jpg"),
        alt: "QC-passed control valve assembly",
        caption: "QC-passed and tagged before dispatch",
      },
    ],
    productSlugs: ["ari-ari-stevi-smart-440-441"],
  },
  {
    label: "STEVI 450/451 + positioner",
    kicker: "Three-way valve + compatible positioner",
    title: "ARI-STEVI 450/451 with compatible positioner",
    description:
      "A three-way control valve and a compatible positioner can be assembled for mixing or diverting service. Mounting, feedback linkage, air connections and signal compatibility are confirmed for the selected actuator.",
    detail:
      "The final assembly arrangement is based on the control signal, actuator action, feedback requirement and project installation details.",
    checklist: [
      "Mixing or diverting duty and valve size confirmed",
      "Positioner input and feedback matched to the control system",
      "Stroke-test and calibration requirements agreed",
    ],
    images: [
      {
        src: withPublicBasePath("/images/assembly/control-valve-batch-assembly.jpg"),
        alt: "Batch of assembled control valve packages",
        caption: "Control valve assembly package",
      },
      {
        src: withPublicBasePath("/images/assembly/stevi448-ytc-positioner-assembly.jpg"),
        alt: "Valve positioner assembly",
        caption: "Positioner fitted and coordinated",
      },
    ],
    productSlugs: [
      "ari-ari-stevi-smart-450-451",
    ],
  },
  {
    label: "STEVI 448 + compatible positioner",
    kicker: "Control valve + compatible positioner",
    title: "ARI-STEVI 448 with compatible positioner",
    description:
      "For modulating duties, a compatible positioner translates the control signal into actuator movement. The signal type, mounting arrangement and required feedback are defined for the application.",
    detail:
      "The selected arrangement is reviewed for enclosure, enclosure rating, calibration and available test documentation.",
    checklist: [
      "Valve and actuator configuration confirmed",
      "Positioner signal and enclosure requirements specified",
      "Calibration and test documentation agreed",
    ],
    images: [
      {
        src: withPublicBasePath("/images/assembly/stevi448-ytc-positioner-detail.jpg"),
        alt: "Detail of assembled control valve positioner",
        caption: "Positioner assembly detail",
      },
      {
        src: withPublicBasePath("/images/assembly/control-valve-detail-qc.jpg"),
        alt: "Control valve assembly quality-check detail",
        caption: "Assembled and inspected package",
      },
    ],
    productSlugs: ["ari-ari-stevi-vario-448-449"],
  },
  {
    label: "Steam trap station",
    kicker: "Condensate management package",
    title: "Ball-float trap with isolation and bypass",
    description:
      "A condensate station can combine a ball-float steam trap with inlet, outlet and bypass isolation, plus an upstream strainer. Confirm the line layout, connection details, operating conditions and maintenance access.",
    detail:
      "The station arrangement is reviewed around condensate load, operating pressure, line layout and maintenance access.",
    checklist: [
      "Confirm condensate load, pressure and connection requirements.",
      "Plan isolation, bypass and strainer placement.",
      "Agree pipework, pressure-test and handover documentation.",
    ],
    images: [
      {
        src: withPublicBasePath("/images/assembly/trap-station-faba-cona-overview.jpg"),
        alt: "Ball-float trap station overview",
        caption: "Trap station overview",
      },
      {
        src: withPublicBasePath("/images/assembly/trap-station-faba-cona-detail.jpg"),
        alt: "Steam trap station detail",
        caption: "Trap station detail",
      },
    ],
    productSlugs: [
      "ari-cona-s",
      "ari-ari-faba-plus-ansi",
      "ari-y-type-strainer-23-050",
    ],
  },
];

export function AssemblyExamples() {
  const [activeIndex, setActiveIndex] = useState(0);
  const example = assemblyExamples[activeIndex];
  const exampleProducts = example.productSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product) => product !== undefined);

  return (
    <section className="bg-paper py-14 sm:py-20">
      <div className="page-gutter mx-auto max-w-[1440px]">
        <div
          role="group"
          aria-label="Assembly package examples"
          className="mb-7 flex gap-2 overflow-x-auto pb-2"
        >
          {assemblyExamples.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={activeIndex === index}
              className={`min-h-10 shrink-0 rounded-md border px-4 text-xs font-semibold transition-colors ${
                activeIndex === index
                  ? "border-navy-950 bg-navy-950 text-white"
                  : "border-steel-200 bg-white text-steel-700 hover:border-navy-950"
              }`}
              onClick={() => setActiveIndex(index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <article className="grid gap-8 border border-steel-200 bg-white p-5 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-orange-600">
              {example.kicker}
            </p>
            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-3xl">
              {example.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              {example.description}
            </p>
            {example.detail ? (
              <p className="mt-3 text-sm leading-7 text-steel-700">
                {example.detail}
              </p>
            ) : null}

            <h4 className="mt-7 text-xs font-semibold uppercase tracking-[0.1em] text-steel-500">
              Assembled &amp; Tested
            </h4>
            <ul className="mt-4 space-y-3">
              {example.checklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-steel-700">
                  <Check
                    size={16}
                    className="mt-1 shrink-0 text-orange-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-steel-100 pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-steel-500">
                The Product Behind This Assembly
              </h4>
              <div className="mt-3 grid gap-3">
                {exampleProducts.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="group flex items-center gap-4 rounded-md border border-steel-200 bg-white p-3 text-sm font-semibold text-navy-950 hover:border-orange-500"
                  >
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm bg-paper">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </div>
                    <span className="flex-1">
                      <span className="block text-sm">{product.name}</span>
                      <span className="mt-1 block text-xs font-semibold text-steel-500">
                        {product.category}
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-navy-950 group-hover:text-orange-600">
                      View <ArrowRight size={14} className="inline" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="grid content-start gap-3 sm:grid-cols-2">
            {example.images.map((image) => (
              <figure
                key={image.src}
                className="overflow-hidden rounded-md border border-steel-100 bg-paper"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy-950/5">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-steel-100 px-3 py-2 text-xs text-steel-500">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

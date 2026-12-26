import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AssemblyExamples } from "@/components/assembly-examples";
import { withPublicBasePath } from "@/lib/public-path";

export const metadata: Metadata = {
  title: "Assembly",
  description:
    "Explore representative valve, positioner and steam-trap assembly packages and the requirements to confirm for each project.",
};

export default function AssemblyPage() {
  return (
    <main>
      <section className="bg-white text-navy-950">
        <div className="page-gutter relative mx-auto max-w-[1440px] py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-7 text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-navy-950">Assembly</li>
            </ol>
          </nav>
          <span className="eyebrow">Capability</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.25rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.045em]">
            Assembly &amp; Testing
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-steel-700 sm:text-base">
            For applicable customer duties, we coordinate valve accessories,
            pneumatic interfaces and assembly requirements, then verify the
            package before dispatch.
          </p>
        </div>
      </section>

      <div className="relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[430px]">
        <Image
          src={withPublicBasePath("/images/assembly/control-valve-batch-assembly.jpg")}
          alt="Batch of industrial control valve assemblies"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <AssemblyExamples />
    </main>
  );
}

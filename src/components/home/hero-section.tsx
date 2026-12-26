import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { withPublicBasePath } from "@/lib/public-path";

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="page-gutter mx-auto max-w-[1440px] py-14 sm:py-20 lg:py-[92px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-[760px]">
            <span className="eyebrow">Steam engineering &amp; process automation</span>
            <h1 className="mt-5 text-[clamp(2.8rem,5.8vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.055em] text-navy-950">
              Complete Steam &amp; Process Engineering Solutions
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-steel-700 sm:text-lg sm:leading-8">
              Industrial Steam Systems, Valves, Process Automation and Engineering Support for Reliable Industrial Operations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact#enquiry" className="button-primary">
                Request a Quote <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/downloads" className="inline-flex min-h-[3.25rem] items-center justify-center gap-3 border border-steel-200 px-5 text-sm font-bold text-navy-950 transition-colors hover:border-navy-950">
                Download Catalogue <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="justify-self-center rounded-sm border border-steel-200 bg-white p-8 shadow-[0_18px_50px_rgba(20,43,64,0.08)] sm:p-10 lg:justify-self-end">
            <Image
              src={withPublicBasePath("/images/brands/quantum-india-engineering-logo.png")}
              alt="Quantum India Engineering"
              width={1580}
              height={380}
              priority
              sizes="(max-width: 1023px) 70vw, 420px"
              className="h-auto w-[min(420px,70vw)] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

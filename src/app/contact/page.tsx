import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/common/contact-form";
import { companyDetails } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Quantum India Engineering about steam engineering and process automation.",
};

export default function ContactPage() {
  const mapHref =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(companyDetails.address);
  const mapEmbedHref =
    "https://www.google.com/maps?q=" +
    encodeURIComponent(companyDetails.address) +
    "&output=embed";
  const whatsappHref = `https://wa.me/${companyDetails.phone.replace(/\D/g, "")}`;

  return (
    <main>
      <section className="bg-white">
        <div className="page-gutter mx-auto max-w-[1440px] pt-7 sm:pt-8">
          <nav aria-label="Breadcrumb" className="text-xs text-steel-500">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-orange-600">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={13} /></li>
              <li aria-current="page" className="text-navy-950">Contact</li>
            </ol>
          </nav>
          <div className="max-w-3xl py-10 sm:py-12">
            <span className="eyebrow">Contact Quantum India Engineering</span>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.045em] text-navy-950">
              Tell us about your application.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-steel-700 sm:text-lg sm:leading-8">
              Share product, process or project details and our team can help
              identify a practical next step.
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter pb-14 pt-10 sm:pb-20 sm:pt-12">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="lg:pt-3">
            <span className="eyebrow">Get in touch</span>
            <h2 className="section-title mt-4 text-navy-950">
              Start with the operating conditions.
            </h2>
            <p className="mt-4 text-sm leading-7 text-steel-700">
              The more information you can share about the medium, size,
              pressure, temperature and duty, the more useful the initial
              discussion can be.
            </p>
            <div className="mt-7 border-t border-steel-200 pt-5">
              <h3 className="text-sm font-semibold text-navy-950">
                {companyDetails.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-steel-700">
                {companyDetails.contactPerson}
              </p>
              <p className="text-xs text-steel-500">
                {companyDetails.designation}
              </p>
              <address className="mt-5 space-y-3 text-sm leading-6 text-steel-700 not-italic">
                <p className="flex gap-3">
                  <MapPin size={17} className="mt-1 shrink-0 text-orange-600" />
                  {companyDetails.address}
                </p>
                <a href={`tel:${companyDetails.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-orange-600">
                  <Phone size={17} className="text-orange-600" />
                  {companyDetails.phone}
                </a>
                <a href={`mailto:${companyDetails.email}`} className="flex items-center gap-3 break-all hover:text-orange-600">
                  <Mail size={17} className="shrink-0 text-orange-600" />
                  {companyDetails.email}
                </a>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-orange-600">
                  <MessageCircle size={17} className="text-orange-600" />
                  WhatsApp
                </a>
              </address>
              <a href={mapHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-orange-600">
                Open in Google Maps <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="mt-7 overflow-hidden rounded-lg border border-steel-200">
              <iframe
                title="Quantum India Engineering location"
                src={mapEmbedHref}
                className="h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div id="enquiry" className="border border-steel-200 bg-paper p-5 sm:p-8">
            <h2 className="text-xl font-semibold text-navy-950">Request a quote</h2>
            <p className="mt-2 text-sm text-steel-700">
              Required fields are marked with an asterisk.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

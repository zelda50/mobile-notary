import Hero from "@/components/hero"
import ServiceCards from "@/components/service-cards"
import PricingTable from "@/components/pricing-table"
import ServiceArea from "@/components/service-area"
import Testimonials from "@/components/testimonials"
import FAQ from "@/components/faq"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "SwiftSign Mobile Notary | On‑Demand Notary Near You",
  description:
    "Bonded, insured, and NNA‑certified mobile notary. We come to your home, office, hospital, or jail. Same‑day and evening appointments available.",
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "SwiftSign Mobile Notary",
    image: "https://example.com/logo.png",
    url: "https://example.com",
    telephone: "+1-555-123-4567",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Your City",
      addressRegion: "Your State",
      postalCode: "00000",
      addressCountry: "US",
    },
    openingHours: "Mo-Su 08:00-20:00",
    areaServed: "Your Metro Area",
    sameAs: ["https://www.nationalnotary.org/"],
  }

  return (
    <main>
      <SiteHeader />
      <Hero />
      <ServiceCards />
      <PricingTable />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-xl border bg-gradient-to-br from-emerald-50 to-white p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{"Ready to notarize?"}</h3>
            <p className="mt-1 text-muted-foreground">
              {"Book a convenient time and location—same‑day and after‑hours available."}
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/book">
              <Button className="bg-emerald-600 hover:bg-emerald-700">{"Book Now"}</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline">{"Get a Quote"}</Button>
            </Link>
          </div>
        </div>
      </section>
      <ServiceArea />
      <Testimonials />
      <FAQ />
      <SiteFooter />

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  )
}

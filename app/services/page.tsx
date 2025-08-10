import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import ServiceCards from "@/components/service-cards"
import PricingTable from "@/components/pricing-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

export const metadata = {
  title: "Services | SwiftSign Mobile Notary",
  description:
    "Real estate closings, power of attorney, healthcare directives, acknowledgments, and more. We travel to you.",
}

export default function ServicesPage() {
  const compliance = [
    "Government‑issued photo ID required for all signers",
    "Documents must be unsigned prior to notarization",
    "Signer must be present and willing",
    "Some documents may require witnesses—please confirm",
  ]
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight">{"Mobile Notary Services"}</h1>
          <p className="mt-2 text-muted-foreground">
            {"Professional, punctual, and precise—tailored to individuals and businesses."}
          </p>
        </div>
        <ServiceCards />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{"Compliance & Requirements"}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 text-sm">
                {compliance.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{"Turnaround & Availability"}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {
                "Same‑day appointments are frequently available. We offer evenings and weekends. Travel fees vary by distance and appointment time."
              }
            </CardContent>
          </Card>
        </div>
        <div className="mt-12">
          <PricingTable />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

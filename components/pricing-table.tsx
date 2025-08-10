import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

export default function PricingTable() {
  const tiers = [
    {
      name: "General Notary",
      price: "$15 / notarization",
      features: ["Per signature notarized", "Travel fee applies", "ID verification included"],
    },
    {
      name: "Mobile Service",
      price: "From $35 travel fee",
      features: ["Distance & time based", "Evenings/weekends available", "On-site convenience"],
      highlight: true,
    },
    {
      name: "Loan Signings",
      price: "From $125 / package",
      features: ["Buyer/Seller/Refi/HELOC", "Print/scan-back options", "Courier drop available"],
    },
  ]
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{"Simple, Transparent Pricing"}</h2>
        <p className="mt-2 text-muted-foreground">
          {"Travel fees vary by distance and appointment time. Get an exact quote during booking."}
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <Card
            key={t.name}
            className={t.highlight ? "border-emerald-300 shadow-sm" : ""}
            aria-label={t.name + " pricing"}
          >
            <CardHeader>
              <CardTitle className="flex items-baseline justify-between">
                <span>{t.name}</span>
                <span className="text-emerald-700">{t.price}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-2 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        {"Note: Pricing may be subject to state regulations and minimums."}
      </p>
    </section>
  )
}

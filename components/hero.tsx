import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export default function Hero({
  businessName = "SwiftSign Mobile Notary",
  tagline = "On‑demand notarization at your home, office, or favorite coffee shop.",
}: {
  businessName?: string
  tagline?: string
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 to-white" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-800">
              {"Bonded • Insured • NNA Certified"}
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              {businessName}
              <span className="block text-emerald-700">{"Mobile Notary Services"}</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{tagline}</p>

            <ul className="mt-6 grid gap-2 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                <span>{"Same‑day and evening appointments available"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                <span>{"Real estate, power of attorney, healthcare directives, and more"}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                <span>{"We travel to you—home, office, hospital, or jail"}</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link href="/book">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                  {"Book an Appointment"}
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline">
                  {"View Services"}
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-2xl bg-emerald-100/50 blur-2xl" aria-hidden="true" />
           <img
              src="/witness.jpg"
              alt="Notary public witnessing a signature"
              className="relative z-10 w-full rounded-xl border shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

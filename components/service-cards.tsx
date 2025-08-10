import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileSignature, Landmark, Hospital, Home, Building2, ScrollText } from "lucide-react"

export default function ServiceCards() {
  const items = [
    {
      title: "Real Estate Closings",
      icon: Landmark,
      desc: "Buyer/Seller packages, HELOC, refinance, and loan modifications.",
    },
    {
      title: "Power of Attorney",
      icon: FileSignature,
      desc: "Durable POA, financial and medical directives notarized on-site.",
    },
    {
      title: "Healthcare & Hospital",
      icon: Hospital,
      desc: "Bedside notarizations for patients and caregivers, including advanced directives.",
    },
    {
      title: "General Acknowledgments",
      icon: ScrollText,
      desc: "Affidavits, parental consent, travel letters, and more.",
    },
    {
      title: "Business & Corporate",
      icon: Building2,
      desc: "Operating agreements, vendor contracts, and HR onboarding docs.",
    },
    {
      title: "Home & Mobile",
      icon: Home,
      desc: "We travel to homes, offices, schools, cafés—wherever is convenient.",
    },
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{"Professional Notary Services"}</h2>
        <p className="mt-2 text-muted-foreground">
          {"Convenient, compliant, and courteous notarizations for every occasion."}
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.title} className="hover:shadow-sm transition">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <div className="h-10 w-10 rounded-md bg-emerald-600/10 text-emerald-700 flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

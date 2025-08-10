import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import BookingForm from "@/components/booking-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Book an Appointment | SwiftSign Mobile Notary",
  description: "Schedule a mobile notary to come to your location. Same‑day and evening appointments available.",
}

export default function BookPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight">{"Book Your Mobile Notary"}</h1>
          <p className="mt-2 text-muted-foreground">
            {"Share a few details and we’ll confirm your appointment with a quick call or email."}
          </p>
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Badge variant="outline" className="border-emerald-300 text-emerald-800">
              {"Bonded & Insured"}
            </Badge>
            <Badge variant="outline" className="border-emerald-300 text-emerald-800">
              {"NNA Certified"}
            </Badge>
          </div>
        </div>
        <div className="mx-auto mt-8 grid max-w-3xl gap-6 md:grid-cols-5">
          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>{"Appointment Details"}</CardTitle>
            </CardHeader>
            <CardContent>
              <BookingForm />
            </CardContent>
          </Card>
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>{"What to Expect"}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3">
              <p>
                {
                  "Bring a valid, government‑issued photo ID and the unsigned documents. If witnesses are required, let us know in advance."
                }
              </p>
              <p>
                {
                  "Travel fees are based on distance and appointment time. We’ll provide an exact quote after reviewing your request."
                }
              </p>
              <p>{"Payment accepted via cash, card, or invoice for businesses."}</p>
            </CardContent>
          </Card>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

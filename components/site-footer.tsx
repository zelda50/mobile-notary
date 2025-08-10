import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react"
import Link from "next/link"

export default function SiteFooter({
  businessName = "SwiftSign Mobile Notary",
  email = "hello@swiftsignnotary.com",
  phone = "(555) 123-4567",
  city = "Your City",
  state = "Your State",
}: {
  businessName?: string
  email?: string
  phone?: string
  city?: string
  state?: string
}) {
  return (
    <footer className="border-t bg-stone-50">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold">
              {"SS"}
            </div>
            <span className="font-semibold">{businessName}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {"Certified mobile notary serving individuals and businesses with secure, on-time signings."}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            <span>{"Bonded & Insured"}</span>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">{"Contact"}</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-700" />
              <a href={"tel:" + phone.replace(/[^\d+]/g, "")} className="hover:underline">
                {phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-700" />
              <a href={"mailto:" + email} className="hover:underline">
                {email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-700" />
              <span>{city + ", " + state}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">{"Links"}</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services" className="hover:underline">
                {"Services"}
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:underline">
                {"Book an Appointment"}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                {"Contact"}
              </Link>
            </li>
            <li>
              <a href="https://www.nationalnotary.org/" target="_blank" rel="noreferrer" className="hover:underline">
                {"NNA Resources"}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>{"© " + new Date().getFullYear() + " " + businessName + ". All rights reserved."}</p>
          <p className="text-xs">
            {"Made with "}
            <span className="text-emerald-700">{"care"}</span>
            {" • "}
            <Link href="/contact" className="hover:underline">
              {"Get a quote"}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

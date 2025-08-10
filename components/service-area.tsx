import { MapPin } from "lucide-react"

export default function ServiceArea({
  title = "Service Area",
  areas = ["Downtown", "Northside", "West End", "East Valley", "South Hills", "County Jails/Hospitals"],
}: {
  title?: string
  areas?: string[]
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-2 text-muted-foreground">
            {"We travel to homes, offices, hospitals, and public locations throughout the region."}
          </p>
          <ul className="mt-6 grid gap-2">
            {areas.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 text-emerald-700" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <img
            src="/pc map.png"
            alt="Map showing the notary service area"
            className="w-full rounded-lg border"
          />
        </div>
      </div>
    </section>
  )
}

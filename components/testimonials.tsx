import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export default function Testimonials() {
  const items = [
    {
      name: "Maria G.",
      text: "Incredible service! Came to the hospital within an hour and handled everything with care.",
    },
    {
      name: "Sean T.",
      text: "Prompt, professional, and knowledgeable. Will definitely call again for our office needs.",
    },
    {
      name: "Ava R.",
      text: "They explained each step and made a complicated signing feel easy. Highly recommend!",
    },
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{"Clients Love Our Convenience"}</h2>
        <p className="mt-2 text-muted-foreground">{"Rated 5.0 by local families and businesses."}</p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {items.map((t) => (
          <Card key={t.name} className="h-full">
            <CardContent className="p-6 flex h-full flex-col justify-between">
              <div className="flex items-center gap-1 text-emerald-600">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
              <p className="mt-3 text-sm">{'"' + t.text + '"'}</p>
              <p className="mt-3 text-xs text-muted-foreground">{"— " + t.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

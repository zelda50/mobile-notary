import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQ() {
  const items = [
    {
      q: "What do I need to bring?",
      a: "A valid, government‑issued photo ID for all signers and the unsigned documents to be notarized.",
    },
    {
      q: "Do you offer same‑day appointments?",
      a: "Yes—based on availability. We also offer evenings and weekends for an additional fee.",
    },
    {
      q: "Can you notarize at hospitals, nursing homes, or jails?",
      a: "Absolutely. We routinely visit medical facilities and detention centers. Please confirm facility rules beforehand.",
    },
    {
      q: "Do you provide remote online notarization (RON)?",
      a: "If permitted by state law, we can arrange RON. Contact us for details and compliance requirements.",
    },
  ]
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-center">{"Frequently Asked Questions"}</h2>
      <Accordion type="single" collapsible className="mt-6">
        {items.map((it, i) => (
          <AccordionItem key={it.q} value={"item-" + i}>
            <AccordionTrigger className="text-left">{it.q}</AccordionTrigger>
            <AccordionContent>{it.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

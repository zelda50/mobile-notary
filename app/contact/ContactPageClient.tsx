"use client"

import type React from "react"

import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/hooks/use-toast"
import { Phone, Mail } from "lucide-react"
import { useState } from "react"

export default function ContactPageClient() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const data = new FormData(e.currentTarget)
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data })
      if (!res.ok) throw new Error("Failed")
      toast({ title: "Message sent", description: "We’ll reply as soon as possible." })
      e.currentTarget.reset()
    } catch (err) {
      toast({ title: "Error", description: "Please try again or call us directly.", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight">{"Contact Us"}</h1>
          <p className="mt-2 text-muted-foreground">{"We’re here to help with quotes, availability, and questions."}</p>
        </div>
        <div className="mx-auto mt-8 grid max-w-3xl gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{"Send a Message"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">{"Name"}</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">{"Email"}</Label>
                  <Input id="email" type="email" name="email" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">{"Message"}</Label>
                  <Textarea id="message" name="message" required />
                </div>
                <Button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700">
                  {loading ? "Sending..." : "Send"}
                </Button>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{"Direct Contact"}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-4">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-700" />
                <a href="tel:+15551234567" className="hover:underline">
                  {"(555) 123-4567"}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-700" />
                <a href="mailto:hello@swiftsignnotary.com" className="hover:underline">
                  {"hello@swiftsignnotary.com"}
                </a>
              </p>
              <p>
                {"Hours: "}
                <span className="text-foreground">{"Mon–Sun 8:00 AM – 8:00 PM"}</span>
              </p>
              <p>{"Same‑day and after‑hours available upon request."}</p>
            </CardContent>
          </Card>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

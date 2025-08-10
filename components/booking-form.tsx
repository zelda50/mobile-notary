"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/hooks/use-toast"
import { Loader2, Calendar, Clock } from "lucide-react"

export default function BookingForm({
  defaultService = "General Notary",
}: {
  defaultService?: string
}) {
  const [loading, setLoading] = useState(false)
  const [confirmation, setConfirmation] = useState<{ id: string } | null>(null)
  const { toast } = useToast()

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setConfirmation(null)
    const data = new FormData(e.currentTarget)
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        body: data,
      })
      if (!res.ok) throw new Error("Failed to book")
      const json = await res.json()
      setConfirmation({ id: json.id })
      toast({ title: "Appointment requested", description: "We’ll confirm shortly by phone or email." })
      e.currentTarget.reset()
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="name">{"Full Name"}</Label>
        <Input id="name" name="name" placeholder="Alex Johnson" required />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="phone">{"Phone"}</Label>
          <Input id="phone" name="phone" placeholder="(555) 123-4567" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">{"Email"}</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" required />
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-1">
          <Label htmlFor="date">{"Preferred Date"}</Label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="date" name="date" type="date" className="pl-9" required />
          </div>
        </div>
        <div className="grid gap-1">
          <Label htmlFor="time">{"Preferred Time"}</Label>
          <div className="relative">
            <Clock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="time" name="time" type="time" className="pl-9" required />
          </div>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="service">{"Service Type"}</Label>
          <Input id="service" name="service" defaultValue={defaultService} list="services" required />
          <datalist id="services">
            <option value="General Notary" />
            <option value="Loan Signing" />
            <option value="Power of Attorney" />
            <option value="Healthcare Directive" />
            <option value="Apostille Courier" />
          </datalist>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="address">{"Signing Location Address"}</Label>
          <Input id="address" name="address" placeholder="123 Main St, City, ST" required />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="notes">{"Notes"}</Label>
        <Textarea id="notes" name="notes" placeholder="Any special instructions, parking, access codes, etc." />
      </div>
      <Button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Request Appointment"}
      </Button>
      {confirmation && (
        <p className="text-sm text-emerald-700">
          {"Request received. Reference: "}
          <span className="font-mono">{confirmation.id}</span>
        </p>
      )}
    </form>
  )
}

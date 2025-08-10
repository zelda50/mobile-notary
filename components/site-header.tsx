"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Phone, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export default function SiteHeader({
  businessName = "SwiftSign Mobile Notary",
  phone = "(555) 123-4567",
}: {
  businessName?: string
  phone?: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold">
              {"SS"}
            </div>
            <span className="font-semibold">{businessName}</span>
          </Link>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          <Link className="text-sm text-muted-foreground hover:text-foreground" href="/services">
            {"Services"}
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground" href="/#pricing">
            {"Pricing"}
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground" href="/#faq">
            {"FAQ"}
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground" href="/contact">
            {"Contact"}
          </Link>
          <Link href="/book">
            <Button className="bg-emerald-600 hover:bg-emerald-700">{"Book Now"}</Button>
          </Link>
          <a
            href={"tel:" + phone.replace(/[^\d+]/g, "")}
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-muted",
              "text-emerald-700 border-emerald-200",
            )}
          >
            <Phone className="h-4 w-4" />
            <span className="font-medium">{phone}</span>
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border"
          onClick={() => setOpen((p) => !p)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="mx-auto max-w-6xl px-4 py-3 grid gap-2">
            <Link className="py-2 text-sm" href="/services" onClick={() => setOpen(false)}>
              {"Services"}
            </Link>
            <Link className="py-2 text-sm" href="/#pricing" onClick={() => setOpen(false)}>
              {"Pricing"}
            </Link>
            <Link className="py-2 text-sm" href="/#faq" onClick={() => setOpen(false)}>
              {"FAQ"}
            </Link>
            <Link className="py-2 text-sm" href="/contact" onClick={() => setOpen(false)}>
              {"Contact"}
            </Link>
            <div className="flex items-center gap-2 pt-2">
              <Link href="/book" onClick={() => setOpen(false)} className="flex-1">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">{"Book Now"}</Button>
              </Link>
              <a
                href={"tel:" + phone.replace(/[^\d+]/g, "")}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-muted text-emerald-700 border-emerald-200"
                onClick={() => setOpen(false)}
              >
                <Phone className="h-4 w-4" />
                <span className="font-medium">{phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

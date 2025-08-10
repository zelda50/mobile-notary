import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const form = await request.formData()
  const name = String(form.get("name") || "")
  const phone = String(form.get("phone") || "")
  const email = String(form.get("email") || "")
  const date = String(form.get("date") || "")
  const time = String(form.get("time") || "")
  const service = String(form.get("service") || "")
  const address = String(form.get("address") || "")
  // Basic validation
  if (!name || !phone || !email || !date || !time || !service || !address) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }
  // In a real app, save to DB or send email/SMS here.
  const id = "SS-" + Math.random().toString(36).slice(2, 8).toUpperCase()
  return NextResponse.json({ id })
}

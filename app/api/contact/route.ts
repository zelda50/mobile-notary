import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const form = await request.formData()
  const name = String(form.get("name") || "")
  const email = String(form.get("email") || "")
  const message = String(form.get("message") || "")
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }
  // In a real app, forward to email or CRM.
  return NextResponse.json({ ok: true })
}

import { NextResponse } from "next/server"

const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzsQaRcJ55pD8xzoyBGHLsUHqIP29b1z5AJoYQ2PwzQsZe0GKzralLmE0qaLz9fUq0O9w/exec"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const formData = new URLSearchParams()
    formData.append("nama", body.nama || "")
    formData.append("noHp", body.noHp || "")
    formData.append("tanggalOrder", body.tanggalOrder || "")

    await fetch(SHEET_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    })

    // Always return success since Google Apps Script may redirect
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error submitting to sheet:", error)
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 })
  }
}

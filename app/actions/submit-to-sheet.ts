"use server"

const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzsQaRcJ55pD8xzoyBGHLsUHqIP29b1z5AJoYQ2PwzQsZe0GKzralLmE0qaLz9fUq0O9w/exec"

export async function submitToSheet(nama: string, noHp: string) {
  const now = new Date()
  const tanggalOrder = now.toLocaleString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  })

  const data = {
    nama,
    noHp,
    tanggalOrder,
  }

  try {
    const response = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(data),
      redirect: "follow",
    })

    console.log("[v0] Sheet submission response status:", response.status)
    return { success: true }
  } catch (error) {
    console.error("[v0] Failed to submit to sheet:", error)
    return { success: false }
  }
}

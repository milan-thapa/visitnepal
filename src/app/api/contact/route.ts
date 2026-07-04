import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit"
import { z } from "zod"

const RATE_LIMIT_CONFIG = {
  prefix: "contact",
  limit: 5,
  windowSeconds: 3600, // 1 hour
}

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100).trim(),
  email: z.string().email("Invalid email address").max(254).toLowerCase(),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000).trim(),
})

export async function POST(request: NextRequest) {
  try {
    const identifier = getClientIdentifier(request.headers)

    const allowed = await checkRateLimit(identifier, RATE_LIMIT_CONFIG)
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      )
    }

    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      const errors: Record<string, string> = {}
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as string
        errors[key] = issue.message
      })
      return NextResponse.json({ error: "Validation failed", errors }, { status: 400 })
    }

    const { name, email, message } = parsed.data

    await prisma.contactSubmission.create({
      data: { name, email, message },
    })

    // Send notification email if Resend is configured
    const resendKey = process.env.RESEND_API_KEY
    if (resendKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Visit Nepal <noreply@visitnepal.com>",
            to: [process.env.ADMIN_EMAIL!],
            subject: `New contact form submission from ${name}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Message:</strong></p>
              <p>${message.replace(/\n/g, "<br>")}</p>
            `,
          }),
        })
      } catch (emailErr) {
        // Don't fail the request if email sending fails — submission is already saved
        console.error("Failed to send notification email:", emailErr)
      }
    }

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    console.error("Contact form submission error:", error)
    return NextResponse.json(
      { error: "Failed to submit contact form" },
      { status: 500 }
    )
  }
}

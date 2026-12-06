import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/validations/contact";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Please check your form fields.",
        },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;
    const recipient = PORTFOLIO_DATA.profile.email;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
        <h2>New Portfolio Message from ${safeName}</h2>
        <p><strong>Reply-To:</strong> ${safeEmail}</p>
        <hr />
        <p>${safeMessage}</p>
      </div>
    `;

    const textBody = `New portfolio message from ${name} (${email}):\n\n${message}`;

    // Option 1: Resend REST API
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM ??
            "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          html: htmlBody,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        const detail = await resendRes.text().catch(() => "");
        console.error("Resend delivery failed:", resendRes.status, detail);
        return NextResponse.json(
          { error: "Email delivery failed via Resend." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Message sent! Nilesh will get back to you soon.",
      });
    }

    // Option 2: Nodemailer SMTP
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT ?? 587);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM ?? smtpUser,
        to: recipient,
        replyTo: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({
        ok: true,
        message: "Message sent! Nilesh will get back to you soon.",
      });
    }

    // Neither email provider configured in environment
    return NextResponse.json(
      {
        error:
          "Server email transport is not configured yet (set RESEND_API_KEY or SMTP_* env vars). Please use the direct email link.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Unexpected error while sending message." },
      { status: 500 }
    );
  }
}
